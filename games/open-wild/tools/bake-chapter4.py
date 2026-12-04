"""Convert the original Blender ink scene into a self-contained glTF scenery kit.

Run with Blender in background mode. The source file is only read.
"""
import json
import math
from pathlib import Path
import struct
import sys
import tempfile

import bpy
from mathutils import Matrix, Vector

output = Path(sys.argv[sys.argv.index("--") + 1]).resolve()
scene = bpy.context.scene
scene.render.engine = "CYCLES"
scene.cycles.device = "CPU"
scene.cycles.samples = 6
scene.view_settings.view_transform = "Standard"
temporary = tempfile.TemporaryDirectory()
scratch = Path(temporary.name)
models = []
source = list(scene.objects)


def select(objects):
    bpy.ops.object.select_all(action="DESELECT")
    for obj in objects:
        obj.hide_set(False)
        obj.hide_select = False
        obj.select_set(True)
    bpy.context.view_layer.objects.active = objects[0]


def prepare(original):
    # Evaluate the authored displacement and bevels before generating bake UVs.
    # The solid outline modifier creates an inverted hull unsuitable for lit UV baking.
    for modifier in original.modifiers:
        if "OUTLINE" in modifier.name.upper():
            modifier.show_viewport = False
        if modifier.type == "SUBSURF":
            modifier.levels = min(2, modifier.levels)
    graph = bpy.context.evaluated_depsgraph_get()
    evaluated = original.evaluated_get(graph)
    data = bpy.data.meshes.new_from_object(evaluated, depsgraph=graph)
    obj = bpy.data.objects.new("Web " + original.name, data)
    scene.collection.objects.link(obj)
    obj.matrix_world = evaluated.matrix_world.copy()
    return obj


def bake(label, originals, size):
    copies = [prepare(item) for item in originals]
    # A co-located source creates spurious AO on the simplified duplicate.
    for original in originals:
        original.hide_render = True
    select(copies)
    if len(copies) > 1:
        bpy.ops.object.join()
    obj = bpy.context.view_layer.objects.active
    obj.name = label
    select([obj])
    # Bound repeated peaks and architectural props before packing their UVs.
    # Leave the few low-poly stone fragments and their authored silhouette intact.
    budgets = {"Pillar": 1000, "Ridge": 850, "Needle": 800, "Shingle": 460,
               "FarPeak": 620, "Pavilion": 5200, "Scroll": 1400, "Skiff": 5900}
    triangle_count = sum(max(1, len(face.vertices) - 2) for face in obj.data.polygons)
    if triangle_count > budgets[label]:
        simplify = obj.modifiers.new("Web silhouette budget", "DECIMATE")
        simplify.ratio = budgets[label] / triangle_count
        bpy.ops.object.modifier_apply(modifier=simplify.name)
    original_uv = obj.data.uv_layers.active.name if obj.data.uv_layers.active else None
    uv = obj.data.uv_layers.new(name="InkBake")
    obj.data.uv_layers.active = uv
    bpy.ops.object.mode_set(mode="EDIT")
    bpy.ops.mesh.select_all(action="SELECT")
    bpy.ops.uv.smart_project(angle_limit=math.radians(70), island_margin=.012)
    bpy.ops.object.mode_set(mode="OBJECT")
    if original_uv:
        obj.data.uv_layers[original_uv].active_render = True
    image = bpy.data.images.new(label, size, size, alpha=False)
    image.colorspace_settings.name = "sRGB"
    for slot in obj.material_slots:
        if not slot.material:
            continue
        mat = slot.material.copy()
        slot.material = mat
        nodes, links = mat.node_tree.nodes, mat.node_tree.links
        if mat.name.startswith(("Oak |", "Lantern |")):
            shader = next((n for n in nodes if n.type == "BSDF_PRINCIPLED"), None)
            emission = nodes.new("ShaderNodeEmission")
            if "amber" in mat.name:
                emission.inputs["Color"].default_value = (1, .49, .095, 1)
            elif shader:
                color = shader.inputs["Base Color"]
                if color.is_linked:
                    links.new(color.links[0].from_socket, emission.inputs["Color"])
                else:
                    emission.inputs["Color"].default_value = color.default_value
            surface = next(n for n in nodes if n.type == "OUTPUT_MATERIAL")
            links.new(emission.outputs[0], surface.inputs["Surface"])
        elif label == "Scroll":
            # Use the packed calligraphy before the compositor-dependent grade.
            source_texture = next(n for n in nodes if n.type == "TEX_IMAGE")
            source_uv = nodes.new("ShaderNodeUVMap")
            source_uv.uv_map = original_uv or ""
            links.new(source_uv.outputs["UV"], source_texture.inputs["Vector"])
            emission = next(n for n in nodes if n.type == "EMISSION")
            links.new(source_texture.outputs["Color"], emission.inputs["Color"])
            emission.inputs["Strength"].default_value = .8
        target = nodes.new("ShaderNodeTexImage")
        target.image = image
        nodes.active = target
    bpy.ops.object.bake(type="EMIT", margin=6, use_clear=True, uv_layer="InkBake")
    for name in list(obj.data.uv_layers.keys()):
        if name != "InkBake":
            obj.data.uv_layers.remove(obj.data.uv_layers[name])
    image.filepath_raw = str(scratch / (label + ".png"))
    image.file_format = "PNG"
    image.save()
    mat = bpy.data.materials.new(label + " ink")
    mat.use_nodes = True
    nodes = mat.node_tree.nodes
    emission = nodes.new("ShaderNodeEmission")
    tex = nodes.new("ShaderNodeTexImage")
    tex.image = image
    mat.node_tree.links.new(tex.outputs["Color"], emission.inputs["Color"])
    mat.node_tree.links.new(emission.outputs[0], nodes.get("Material Output").inputs["Surface"])
    obj.data.materials.clear()
    obj.data.materials.append(mat)
    for face in obj.data.polygons:
        face.material_index = 0
    # Templates share an origin at their footprint. Keep the baked world-space shape.
    obj.data.transform(obj.matrix_world)
    obj.matrix_world = Matrix.Identity(4)
    coords = [v.co for v in obj.data.vertices]
    center = Vector([(min(v[i] for v in coords) + max(v[i] for v in coords)) / 2 for i in range(3)])
    center.z = min(v.z for v in coords)
    obj.data.transform(Matrix.Translation(-center))
    models.append(obj)
    obj.hide_render = True
    print("BAKED", label, len(coords), flush=True)


for label, name, size in [
    ("Pillar", "Cube.002", 768), ("Ridge", "Cube", 512),
    ("Needle", "Cube.008", 512), ("Shingle", "立方体.010", 384),
    ("FarPeak", "Cube.055", 512), ("Pavilion", "polySurface229", 768),
    ("Scroll", "卷轴2.006", 768),
]:
    bake(label, [bpy.data.objects[name]], size)

boat = [obj for obj in source if obj.type == "MESH" and obj.data.materials
        and obj.data.materials[0] and obj.data.materials[0].name.startswith(("Oak |", "Lantern |"))]
bake("Skiff", boat, 1024)

# The trees use particle-instanced foliage. Render the source canopy + branches
# together with transparent film, retaining their fine silhouettes at distance.
tree = bpy.data.objects["BezierCurve.009"]
foliage = {tree}
for system in tree.particle_systems:
    if system.settings.instance_collection:
        foliage.update(system.settings.instance_collection.all_objects)
for obj in scene.objects:
    if obj.type == "MESH":
        obj.hide_render = obj not in foliage
scene.render.film_transparent = True
scene.render.use_compositing = False
scene.render.resolution_x = scene.render.resolution_y = 512
scene.render.resolution_percentage = 100
scene.render.image_settings.file_format = "PNG"
scene.render.image_settings.color_mode = "RGBA"
camera = scene.camera
camera.data.type = "ORTHO"
camera.data.ortho_scale = 5.2
center = sum((tree.matrix_world @ Vector(corner) for corner in tree.bound_box), Vector()) / 8
center.z += .28
camera.location = center + Vector((0, -12, 1.0))
camera.rotation_euler = (center-camera.location).to_track_quat("-Z", "Y").to_euler()
scene.render.filepath = str(scratch / "Pine.png")
bpy.ops.render.render(write_still=True)
def create_card(name, image):
    bpy.ops.mesh.primitive_plane_add(size=1, location=(0, 0, 0))
    card = bpy.context.object
    card.name = name
    card.data.transform(Matrix.Translation((0, 0, .5)) @ Matrix.Rotation(math.pi/2, 4, "X"))
    mat = bpy.data.materials.new(name + " mask")
    mat.use_nodes = True
    tex = mat.node_tree.nodes.new("ShaderNodeTexImage")
    tex.image = image
    bsdf = mat.node_tree.nodes.get("Principled BSDF")
    mat.node_tree.links.new(tex.outputs["Color"], bsdf.inputs["Base Color"])
    mat.node_tree.links.new(tex.outputs["Alpha"], bsdf.inputs["Alpha"])
    card.data.materials.append(mat)
    models.append(card)


create_card("Pine", bpy.data.images.load(scene.render.filepath))
# Keep the authored grayscale density as a texture. Three samples its green
# channel as opacity and supplies the mist color in linear working space.
cloud = bpy.data.images["云层01.psd"].copy()
cloud.scale(256, 256)
cloud.filepath_raw = str(scratch / "Cloud.png")
cloud.file_format = "PNG"
cloud.save()
create_card("Mist", cloud)
for obj in models:
    obj.hide_render = False
select(models)
output.parent.mkdir(parents=True, exist_ok=True)
bpy.ops.export_scene.gltf(filepath=str(output), export_format="GLB", use_selection=True,
                          export_apply=True, export_cameras=False, export_lights=False,
                          export_draco_mesh_compression_enable=True, export_draco_mesh_compression_level=7,
                          export_animations=False, export_image_format="WEBP", export_image_quality=88)
raw = output.read_bytes()
length, chunk = struct.unpack_from("<II", raw, 12)
doc = json.loads(raw[20:20 + length])
binary = raw[20 + length:]
for mat in doc["materials"]:
    pbr = mat.setdefault("pbrMetallicRoughness", {})
    if "emissiveTexture" in mat:
        pbr["baseColorTexture"] = mat.pop("emissiveTexture")
        mat.pop("emissiveFactor", None)
    pbr["baseColorFactor"] = [1, 1, 1, 1]
    pbr["metallicFactor"] = 0
    mat.setdefault("extensions", {})["KHR_materials_unlit"] = {}
    if mat["name"] == "Pine mask":
        mat.update(alphaMode="MASK", alphaCutoff=.3, doubleSided=True)
doc.setdefault("extensionsUsed", []).append("KHR_materials_unlit")
doc["asset"]["extras"] = {"source": bpy.path.basename(bpy.data.filepath)}
payload = json.dumps(doc, separators=(",", ":")).encode()
payload += b" " * (-len(payload) % 4)
output.write_bytes(struct.pack("<III", 0x46546c67, 2, 20+len(payload)+len(binary))
                   + struct.pack("<II", len(payload), chunk) + payload + binary)
print("EXPORTED", output, output.stat().st_size)
