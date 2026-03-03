import { application } from "./application"

import TabController from "./tab_controller"
import ParameterController from "./parameter_controller"
import PreviewController from "./preview_controller"
import CodeEditorController from "./code_editor_controller"
import WasmController from "./wasm_controller"
import LuaController from "./lua_controller"
import CarbonMountController from "./carbon_mount_controller"

application.register("tab", TabController)
application.register("parameter", ParameterController)
application.register("preview", PreviewController)
application.register("code-editor", CodeEditorController)
application.register("wasm", WasmController)
application.register("lua", LuaController)
application.register("carbon-mount", CarbonMountController)
