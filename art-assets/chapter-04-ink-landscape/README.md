# Chapter 04 ink-wash landscape

Blender source for the fourth stop in *Next Stop: The Open Wild*. The original project is named **诗中世界2.blend**.

- [Download the editable Blender scene (137 MiB)](https://github.com/sd5913/Popping-Minions/releases/download/chapter-04-scene-source/chapter-04-ink-landscape.blend)
- [View the accompanying image](references/ink-landscape.jpg)

## Live river scenery

The live game uses a portable scenery kit baked from the boat-and-lantern revision
of this landscape, **舟入诗中世界 - 靛蓝暖金.blend**. The ink gradients, pavilion,
scroll, oak planks, brass lantern and particle tree come from that scene. The
browser places these objects along the playable banks and reflects them into
the animated water.

From `games/open-wild`, with Blender 5.3 and its glTF/Draco exporter installed,
rebuild the embedded WebP textures and compressed meshes with:

```sh
blender -b --disable-autoexec -t 5 "/path/to/舟入诗中世界 - 靛蓝暖金.blend" \
  --python-exit-code 1 --python tools/bake-chapter4.py -- public/models/chapter4-ink.glb
```

The game loads the kit through the existing chapter asset loader. Its mountain
and architecture geometry is instanced, the foliage uses an alpha-tested canopy
and the mist uses the source cloud density as opacity. The river reflects the banks and boat every frame through a smaller render
target. Touch and hand-input modes use a 224-pixel long side.

The river retains the original 96-unit visual spacing while the 76.5-unit
simulation controls timed boarding and gameplay events. These captures show
the actual WebGL build on an NVIDIA RTX 3060 after restoring that spacing.

![Live river at the start](renders/live-river-start.jpg)

![Boat and obstacles midway through the river](renders/live-river-middle.jpg)
