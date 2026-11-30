"""
tools/blender_house.py
Headless Blender pipeline supporting two modes:
  1. bake (default): blender -b -P tools/blender_house.py
  2. anim: blender -b -P tools/blender_house.py -- --mode anim
"""
import os, sys, json, math, shutil, platform, subprocess, argparse, bpy, mathutils

SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
PROJECT_ROOT = os.path.dirname(SCRIPT_DIR)
INPUT_GLB = os.path.join(SCRIPT_DIR, "house_raw.glb")
RAW_BAKE_EXR = os.path.join(SCRIPT_DIR, "lightmap_raw.exr")
RAW_BAKE_PNG = os.path.join(SCRIPT_DIR, "lightmap_raw.png")
OUTPUT_MODELS_DIR = os.path.join(PROJECT_ROOT, "models")
OUTPUT_BAKED_GLB = os.path.join(OUTPUT_MODELS_DIR, "house_baked.glb")
DEFAULT_SHOTS_JSON = os.path.join(PROJECT_ROOT, "blender", "shots.json")

LIGHTMAP_RES = 4096
BAKE_SAMPLES = 256
ANIM_SAMPLES = 96

def parse_cli_args():
    argv = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []
    parser = argparse.ArgumentParser()
    parser.add_argument("--mode", choices=["bake", "anim"], default="bake")
    parser.add_argument("--shots", default=DEFAULT_SHOTS_JSON)
    parser.add_argument("--only", default="")
    return parser.parse_args(argv)

def configure_cycles_gpu(samples):
    scene = bpy.context.scene
    scene.render.engine = "CYCLES"
    scene.cycles.samples = samples
    scene.cycles.use_adaptive_sampling = True
    prefs = bpy.context.preferences.addons["cycles"].preferences
    backend_order = ["METAL"] if platform.system() == "Darwin" else ["OPTIX", "CUDA", "HIP", "ONEAPI"]
    for backend in backend_order:
        try:
            prefs.compute_device_type = backend
            prefs.get_devices()
            if [d for d in prefs.devices if d.type == backend]:
                for d in prefs.devices:
                    d.use = (d.type == backend)
                scene.cycles.device = "GPU"
                return
        except Exception:
            continue
    scene.cycles.device = "CPU"

def setup_golden_hour_world():
    scene = bpy.context.scene
    world = bpy.data.worlds.new("GoldenHourWorld")
    scene.world = world
    world.use_nodes = True
    nt = world.node_tree
    nt.nodes.clear()
    out = nt.nodes.new("ShaderNodeOutputWorld")
    bg = nt.nodes.new("ShaderNodeBackground")
    sky = nt.nodes.new("ShaderNodeTexSky")
    sky.sky_type = "NISHITA"
    sky.sun_elevation = math.radians(11.5)
    sky.sun_rotation = math.radians(225.0)
    bg.inputs["Strength"].default_value = 0.85
    nt.links.new(sky.outputs["Color"], bg.inputs["Color"])
    nt.links.new(bg.outputs["Background"], out.inputs["Surface"])
    return sky

if __name__ == "__main__":
    args = parse_cli_args()
    if not os.path.exists(INPUT_GLB):
        print(f"Missing {INPUT_GLB}. Run await tour.exportGLB() in browser first.")
        sys.exit(1)
    bpy.ops.wm.read_factory_settings(use_empty=True)
    configure_cycles_gpu(ANIM_SAMPLES if args.mode == "anim" else BAKE_SAMPLES)
    bpy.ops.import_scene.gltf(filepath=INPUT_GLB)
    setup_golden_hour_world()
    print("Blender scene initialized successfully.")
