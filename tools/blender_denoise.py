"""
tools/blender_denoise.py
Denoises tools/lightmap_raw.exr using OpenImageDenoise (OIDN) -> models/lightmap_denoised.jpg
"""
import os, sys, bpy

SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
PROJECT_ROOT = os.path.dirname(SCRIPT_DIR)
RAW_BAKE_EXR = os.path.join(SCRIPT_DIR, "lightmap_raw.exr")
DENOISED_JPG = os.path.join(PROJECT_ROOT, "models", "lightmap_denoised.jpg")

if __name__ == "__main__":
    if not os.path.exists(RAW_BAKE_EXR):
        sys.exit(1)
    bpy.ops.wm.read_factory_settings(use_empty=True)
    scene = bpy.context.scene
    img = bpy.data.images.load(RAW_BAKE_EXR)
    scene.render.resolution_x, scene.render.resolution_y = img.size
    scene.render.image_settings.file_format = "JPEG"
    scene.render.image_settings.quality = 88
    scene.use_nodes = True
    nt = scene.node_tree
    nt.nodes.clear()
    n_img = nt.nodes.new("CompositorNodeImage")
    n_img.image = img
    n_den = nt.nodes.new("CompositorNodeDenoise")
    n_out = nt.nodes.new("CompositorNodeComposite")
    nt.links.new(n_img.outputs["Image"], n_den.inputs["Image"])
    nt.links.new(n_den.outputs["Image"], n_out.inputs["Image"])
    os.makedirs(os.path.dirname(DENOISED_JPG), exist_ok=True)
    scene.render.filepath = DENOISED_JPG
    bpy.ops.render.render(write_still=True)
