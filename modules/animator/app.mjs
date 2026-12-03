
import * as $float from "../gleam_stdlib/gleam/float.mjs";
import * as $int from "../gleam_stdlib/gleam/int.mjs";
import * as $list from "../gleam_stdlib/gleam/list.mjs";
import * as $result from "../gleam_stdlib/gleam/result.mjs";
import * as $string from "../gleam_stdlib/gleam/string.mjs";
import * as $lustre from "../lustre/lustre.mjs";
import * as $attr from "../lustre/lustre/attribute.mjs";
import * as $effect from "../lustre/lustre/effect.mjs";
import * as $element from "../lustre/lustre/element.mjs";
import * as $html from "../lustre/lustre/element/html.mjs";
import * as $keyed from "../lustre/lustre/element/keyed.mjs";
import * as $event from "../lustre/lustre/event.mjs";
import * as $builtins from "./builtins.mjs";
import * as $data from "./data.mjs";
import * as $drawing from "./drawing.mjs";
import * as $editor from "./editor.mjs";
import * as $errors from "./errors.mjs";
import {
  Ok,
  List$Empty$const as $List$Empty$const,
  prepend as listPrepend,
  CustomType as $CustomType,
  makeError,
} from "./gleam.mjs";
import * as $maze from "./maze.mjs";
import * as $parser from "./parser.mjs";
import * as $render from "./render.mjs";
import * as $scene from "./scene.mjs";
import * as $shape from "./shape.mjs";

const FILEPATH = "src/app.gleam";

export class Model extends $CustomType {
  constructor(source, code_open, output, library, shape_slider, speed, menu_revision, scene_open) {
    super();
    this.source = source;
    this.code_open = code_open;
    this.output = output;
    this.library = library;
    this.shape_slider = shape_slider;
    this.speed = speed;
    this.menu_revision = menu_revision;
    this.scene_open = scene_open;
  }
}
export const Model$Model = (source, code_open, output, library, shape_slider, speed, menu_revision, scene_open) =>
  new Model(source,
  code_open,
  output,
  library,
  shape_slider,
  speed,
  menu_revision,
  scene_open);
export const Model$isModel = (value) => value instanceof Model;
export const Model$Model$source = (value) => value.source;
export const Model$Model$0 = (value) => value.source;
export const Model$Model$code_open = (value) => value.code_open;
export const Model$Model$1 = (value) => value.code_open;
export const Model$Model$output = (value) => value.output;
export const Model$Model$2 = (value) => value.output;
export const Model$Model$library = (value) => value.library;
export const Model$Model$3 = (value) => value.library;
export const Model$Model$shape_slider = (value) => value.shape_slider;
export const Model$Model$4 = (value) => value.shape_slider;
export const Model$Model$speed = (value) => value.speed;
export const Model$Model$5 = (value) => value.speed;
export const Model$Model$menu_revision = (value) => value.menu_revision;
export const Model$Model$6 = (value) => value.menu_revision;
export const Model$Model$scene_open = (value) => value.scene_open;
export const Model$Model$7 = (value) => value.scene_open;

export class SetCode extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SetCode = ($0) => new SetCode($0);
export const Msg$isSetCode = (value) => value instanceof SetCode;
export const Msg$SetCode$0 = (value) => value[0];

export class ToggleCode extends $CustomType {}
export const Msg$ToggleCode$const = new ToggleCode();
export const Msg$ToggleCode = () => Msg$ToggleCode$const;
export const Msg$isToggleCode = (value) => value instanceof ToggleCode;

export class LoadLibrary extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$LoadLibrary = ($0) => new LoadLibrary($0);
export const Msg$isLoadLibrary = (value) => value instanceof LoadLibrary;
export const Msg$LoadLibrary$0 = (value) => value[0];

export class SelectDrawing extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SelectDrawing = ($0) => new SelectDrawing($0);
export const Msg$isSelectDrawing = (value) => value instanceof SelectDrawing;
export const Msg$SelectDrawing$0 = (value) => value[0];

export class NameDrawing extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$NameDrawing = ($0) => new NameDrawing($0);
export const Msg$isNameDrawing = (value) => value instanceof NameDrawing;
export const Msg$NameDrawing$0 = (value) => value[0];

export class SetShape extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SetShape = ($0) => new SetShape($0);
export const Msg$isSetShape = (value) => value instanceof SetShape;
export const Msg$SetShape$0 = (value) => value[0];

export class SetSpeed extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SetSpeed = ($0) => new SetSpeed($0);
export const Msg$isSetSpeed = (value) => value instanceof SetSpeed;
export const Msg$SetSpeed$0 = (value) => value[0];

export class Reset extends $CustomType {}
export const Msg$Reset$const = new Reset();
export const Msg$Reset = () => Msg$Reset$const;
export const Msg$isReset = (value) => value instanceof Reset;

export class SetScene extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SetScene = ($0) => new SetScene($0);
export const Msg$isSetScene = (value) => value instanceof SetScene;
export const Msg$SetScene$0 = (value) => value[0];

export class ResetCamera extends $CustomType {}
export const Msg$ResetCamera$const = new ResetCamera();
export const Msg$ResetCamera = () => Msg$ResetCamera$const;
export const Msg$isResetCamera = (value) => value instanceof ResetCamera;

export class LoadMaze extends $CustomType {}
export const Msg$LoadMaze$const = new LoadMaze();
export const Msg$LoadMaze = () => Msg$LoadMaze$const;
export const Msg$isLoadMaze = (value) => value instanceof LoadMaze;

const default_code = "fn draw(shape_slider: Int) -> List(Path) {\n  [Path(Line(Point(0, 0), Point(100, 100)), 0, 10, 2)]\n}\n";

/**
 * Your app's public address, once you've deployed it in Problem 13, such as
 * "https://your-username.github.io/animator/".
 */
export const public_url = "https://lucasjhan08.github.io/animator/";

/**
 * Set to True if you would like your app's URL included in the course gallery.
 */
export const include_app_in_gallery = false;

/**
 * A link to your video from Problem 14, which anyone with the link can watch.
 */
export const video_url = "";

/**
 * Set to True if you would like your video included in the course gallery.
 */
export const include_video_in_gallery = false;

export function init(_) {
  return [
    new Model(
      $data.source($data.initial()),
      true,
      "",
      $data.initial(),
      10,
      1.0,
      0,
      false,
    ),
    $effect.from(
      (dispatch) => {
        $scene.set_active(false);
        return dispatch(new LoadLibrary($data.load()));
      },
    ),
  ];
}

function run_source(shape_slider, source) {
  let $ = $parser.parse_program(source, $builtins.global_frame());
  if ($ instanceof Ok) {
    let program = $[0];
    let _pipe = $drawing.try_draw(shape_slider, program);
    return $result.map_error(_pipe, $errors.error_message);
  } else {
    return $;
  }
}

function redraw(model, restart, save) {
  let _block;
  let $1 = run_source(model.shape_slider, model.source);
  if ($1 instanceof Ok) {
    let paths = $1[0];
    _block = [
      $list.map(
        paths,
        (_capture) => { return $render.render_path(_capture, "#89ddff"); },
      ),
      "",
    ];
  } else {
    let message = $1[0];
    _block = [$List$Empty$const, message];
  }
  let $ = _block;
  let paths = $[0];
  let output = $[1];
  return [
    new Model(
      model.source,
      model.code_open,
      output,
      model.library,
      model.shape_slider,
      model.speed,
      model.menu_revision,
      model.scene_open,
    ),
    $effect.from(
      (_) => {
        if (save) {
          $data.save(model.library);
        } else {
          undefined;
        }
        $render.set_drawing(paths);
        $scene.set_drawing(paths, model.library.selected === "maze");
        if (restart) {
          $render.reset_clock();
        } else {
          undefined;
        }
        return $render.set_speed(model.speed);
      },
    ),
  ];
}

function open_library(model, library) {
  let source = $data.source(library);
  let $ = redraw(
    new Model(
      source,
      model.code_open,
      model.output,
      library,
      model.shape_slider,
      model.speed,
      model.menu_revision,
      model.scene_open,
    ),
    true,
    true,
  );
  let model$1 = $[0];
  let drawing_effect = $[1];
  return [
    model$1,
    $effect.batch(
      listPrepend(
        $editor.mount(source, (var0) => { return new SetCode(var0); }),
        listPrepend(drawing_effect, $List$Empty$const),
      ),
    ),
  ];
}

function parse_speed(value) {
  let $ = $float.parse(value);
  if ($ instanceof Ok) {
    return $;
  } else {
    let _pipe = $int.parse(value);
    return $result.map(_pipe, $int.to_float);
  }
}

export function update(model, msg) {
  if (msg instanceof SetCode) {
    let text = msg[0];
    return redraw(
      new Model(
        text,
        model.code_open,
        model.output,
        $data.set_source(model.library, text),
        model.shape_slider,
        model.speed,
        model.menu_revision,
        model.scene_open,
      ),
      true,
      true,
    );
  } else if (msg instanceof ToggleCode) {
    return [
      new Model(
        model.source,
        !model.code_open,
        model.output,
        model.library,
        model.shape_slider,
        model.speed,
        model.menu_revision,
        model.scene_open,
      ),
      $effect.none(),
    ];
  } else if (msg instanceof LoadLibrary) {
    let library = msg[0];
    return open_library(model, library);
  } else if (msg instanceof SelectDrawing) {
    let $ = msg[0];
    if ($ === "") {
      return [
        model,
        $effect.from(
          (dispatch) => {
            return dispatch(new NameDrawing($data.prompt_drawing_name()));
          },
        ),
      ];
    } else {
      let name = $;
      let $1 = $list.key_find(model.library.drawings, name);
      if ($1 instanceof Ok) {
        return open_library(
          model,
          (() => {
            let _record = model.library;
            return new $data.Library(name, _record.drawings);
          })(),
        );
      } else {
        return [model, $effect.none()];
      }
    }
  } else if (msg instanceof NameDrawing) {
    let name = msg[0];
    let model$1 = new Model(
      model.source,
      model.code_open,
      model.output,
      model.library,
      model.shape_slider,
      model.speed,
      model.menu_revision + 1,
      model.scene_open,
    );
    let name$1 = $string.trim(name);
    if (name$1 === "") {
      return [model$1, $effect.none()];
    } else {
      let _block;
      let $ = $list.key_find(model$1.library.drawings, name$1);
      if ($ instanceof Ok) {
        _block = model$1.library.drawings;
      } else {
        _block = $list.append(
          model$1.library.drawings,
          listPrepend([name$1, default_code], $List$Empty$const),
        );
      }
      let drawings = _block;
      return open_library(model$1, new $data.Library(name$1, drawings));
    }
  } else if (msg instanceof SetShape) {
    let value = msg[0];
    let $ = $int.parse(value);
    if ($ instanceof Ok) {
      let value$1 = $[0];
      return redraw(
        new Model(
          model.source,
          model.code_open,
          model.output,
          model.library,
          $int.clamp(value$1, 0, 100),
          model.speed,
          model.menu_revision,
          model.scene_open,
        ),
        false,
        false,
      );
    } else {
      return [model, $effect.none()];
    }
  } else if (msg instanceof SetSpeed) {
    let value = msg[0];
    let $ = parse_speed(value);
    if ($ instanceof Ok) {
      let value$1 = $[0];
      let speed = $float.clamp(value$1, -3.0, 3.0);
      return [
        new Model(
          model.source,
          model.code_open,
          model.output,
          model.library,
          model.shape_slider,
          speed,
          model.menu_revision,
          model.scene_open,
        ),
        $effect.from((_) => { return $render.set_speed(speed); }),
      ];
    } else {
      return [model, $effect.none()];
    }
  } else if (msg instanceof Reset) {
    return [model, $effect.from((_) => { return $render.reset_clock(); })];
  } else if (msg instanceof SetScene) {
    let active = msg[0];
    return [
      new Model(
        model.source,
        model.code_open,
        model.output,
        model.library,
        model.shape_slider,
        model.speed,
        model.menu_revision,
        active,
      ),
      $effect.from((_) => { return $scene.set_active(active); }),
    ];
  } else if (msg instanceof ResetCamera) {
    return [model, $effect.from((_) => { return $scene.reset_camera(); })];
  } else {
    let _block;
    let $ = $list.key_find(model.library.drawings, "maze");
    if ($ instanceof Ok) {
      _block = model.library.drawings;
    } else {
      _block = $list.append(
        model.library.drawings,
        listPrepend(["maze", $maze.source], $List$Empty$const),
      );
    }
    let drawings = _block;
    let $1 = open_library(
      new Model(
        model.source,
        model.code_open,
        model.output,
        model.library,
        model.shape_slider,
        model.speed,
        model.menu_revision,
        true,
      ),
      new $data.Library("maze", drawings),
    );
    let next = $1[0];
    let load = $1[1];
    return [
      next,
      $effect.batch(
        listPrepend(
          load,
          listPrepend(
            $effect.from(
              (_) => {
                $scene.set_active(true);
                return $scene.reset_camera();
              },
            ),
            $List$Empty$const,
          ),
        ),
      ),
    ];
  }
}

function view_reveal_code(model) {
  let $ = model.code_open;
  if ($) {
    return $element.none();
  } else {
    return $html.button(
      listPrepend(
        $attr.class$("icon-btn reveal-code"),
        listPrepend(
          $attr.attribute("title", "Show code"),
          listPrepend($event.on_click(Msg$ToggleCode$const), $List$Empty$const),
        ),
      ),
      listPrepend($html.text("⟩"), $List$Empty$const),
    );
  }
}

function view_scene(model) {
  return $html.div(
    listPrepend($attr.class$("scene-area"), $List$Empty$const),
    listPrepend(
      $html.canvas(
        listPrepend(
          $attr.id("scene-canvas"),
          listPrepend(
            $attr.attribute("tabindex", "0"),
            listPrepend(
              $attr.attribute(
                "aria-label",
                "Your drawing extruded upwards to the fixed default camera height. WASD to walk, arrows to look, Space to rise, Shift and Space to descend, R to reset.",
              ),
              listPrepend(
                $attr.attribute("aria-describedby", "scene-help"),
                $List$Empty$const,
              ),
            ),
          ),
        ),
      ),
      listPrepend(
        $html.div(
          listPrepend($attr.class$("scene-legend"), $List$Empty$const),
          listPrepend(
            $html.span(
              $List$Empty$const,
              listPrepend($html.text(model.library.selected), $List$Empty$const),
            ),
            listPrepend(
              $html.span(
                $List$Empty$const,
                listPrepend(
                  $html.text(
                    "Complete drawing · fixed default viewpoint height",
                  ),
                  $List$Empty$const,
                ),
              ),
              $List$Empty$const,
            ),
          ),
        ),
        listPrepend(
          $html.div(
            listPrepend(
              $attr.class$("scene-crosshair"),
              listPrepend(
                $attr.attribute("aria-hidden", "true"),
                $List$Empty$const,
              ),
            ),
            listPrepend($html.text("+"), $List$Empty$const),
          ),
          listPrepend(
            $html.div(
              listPrepend(
                $attr.class$("scene-help"),
                listPrepend($attr.id("scene-help"), $List$Empty$const),
              ),
              listPrepend(
                $html.p(
                  $List$Empty$const,
                  listPrepend(
                    $html.text("Click the scene to explore"),
                    $List$Empty$const,
                  ),
                ),
                listPrepend(
                  $html.span(
                    $List$Empty$const,
                    listPrepend(
                      $html.text(
                        "W A S D  walk   /   ← ↑ ↓ →  look   /   Space  up   /   Shift + Space  down   /   R  reset",
                      ),
                      $List$Empty$const,
                    ),
                  ),
                  listPrepend(
                    $html.span(
                      listPrepend(
                        $attr.id("scene-status"),
                        listPrepend(
                          $attr.attribute("role", "status"),
                          $List$Empty$const,
                        ),
                      ),
                      $List$Empty$const,
                    ),
                    $List$Empty$const,
                  ),
                ),
              ),
            ),
            listPrepend(
              (() => {
                let $ = model.output;
                if ($ === "") {
                  return $element.none();
                } else {
                  return $html.pre(
                    listPrepend(
                      $attr.class$("output error-output"),
                      listPrepend(
                        $attr.attribute("role", "alert"),
                        $List$Empty$const,
                      ),
                    ),
                    listPrepend($html.text(model.output), $List$Empty$const),
                  );
                }
              })(),
              $List$Empty$const,
            ),
          ),
        ),
      ),
    ),
  );
}

function view_controls(model) {
  return $html.div(
    listPrepend($attr.class$("controls"), $List$Empty$const),
    listPrepend(
      $html.div(
        listPrepend($attr.class$("library-control"), $List$Empty$const),
        listPrepend(
          $html.label(
            listPrepend($attr.for$("drawing-select"), $List$Empty$const),
            listPrepend($html.text("Drawing"), $List$Empty$const),
          ),
          listPrepend(
            $keyed.div(
              $List$Empty$const,
              listPrepend(
                [
                  $int.to_string(model.menu_revision),
                  $html.select(
                    listPrepend(
                      $attr.id("drawing-select"),
                      listPrepend(
                        $attr.attribute("data-test-id", "drawing-select"),
                        listPrepend(
                          $attr.value(model.library.selected),
                          listPrepend(
                            $event.on_change(
                              (var0) => { return new SelectDrawing(var0); },
                            ),
                            $List$Empty$const,
                          ),
                        ),
                      ),
                    ),
                    $list.append(
                      $list.map(
                        model.library.drawings,
                        (entry) => {
                          return $html.option(
                            listPrepend(
                              $attr.value(entry[0]),
                              listPrepend(
                                $attr.selected(
                                  entry[0] === model.library.selected,
                                ),
                                $List$Empty$const,
                              ),
                            ),
                            entry[0],
                          );
                        },
                      ),
                      listPrepend(
                        $html.option(
                          listPrepend($attr.value(""), $List$Empty$const),
                          "+ New drawing…",
                        ),
                        $List$Empty$const,
                      ),
                    ),
                  ),
                ],
                $List$Empty$const,
              ),
            ),
            listPrepend(
              $html.span(
                listPrepend($attr.class$("control-hint"), $List$Empty$const),
                listPrepend(
                  $html.text("Edits save automatically in this browser"),
                  $List$Empty$const,
                ),
              ),
              $List$Empty$const,
            ),
          ),
        ),
      ),
      listPrepend(
        $html.div(
          listPrepend($attr.class$("slider-control"), $List$Empty$const),
          listPrepend(
            $html.label(
              listPrepend($attr.for$("shape-slider"), $List$Empty$const),
              listPrepend(
                $html.text("Shape · " + $int.to_string(model.shape_slider)),
                $List$Empty$const,
              ),
            ),
            listPrepend(
              $html.input(
                listPrepend(
                  $attr.id("shape-slider"),
                  listPrepend(
                    $attr.type_("range"),
                    listPrepend(
                      $attr.attribute("data-test-id", "shape-slider"),
                      listPrepend(
                        $attr.attribute("min", "0"),
                        listPrepend(
                          $attr.attribute("max", "100"),
                          listPrepend(
                            $attr.attribute("step", "1"),
                            listPrepend(
                              $attr.value($int.to_string(model.shape_slider)),
                              listPrepend(
                                $event.on_input(
                                  (var0) => { return new SetShape(var0); },
                                ),
                                $List$Empty$const,
                              ),
                            ),
                          ),
                        ),
                      ),
                    ),
                  ),
                ),
              ),
              $List$Empty$const,
            ),
          ),
        ),
        listPrepend(
          $html.div(
            listPrepend(
              $attr.class$("slider-control speed-control"),
              $List$Empty$const,
            ),
            listPrepend(
              $html.label(
                listPrepend($attr.for$("speed-slider"), $List$Empty$const),
                listPrepend(
                  $html.text(("Speed · " + $float.to_string(model.speed)) + "×"),
                  $List$Empty$const,
                ),
              ),
              listPrepend(
                $html.input(
                  listPrepend(
                    $attr.id("speed-slider"),
                    listPrepend(
                      $attr.type_("range"),
                      listPrepend(
                        $attr.attribute("data-test-id", "speed-slider"),
                        listPrepend(
                          $attr.attribute("min", "-3"),
                          listPrepend(
                            $attr.attribute("max", "3"),
                            listPrepend(
                              $attr.attribute("step", "0.1"),
                              listPrepend(
                                $attr.value($float.to_string(model.speed)),
                                listPrepend(
                                  $event.on_input(
                                    (var0) => { return new SetSpeed(var0); },
                                  ),
                                  $List$Empty$const,
                                ),
                              ),
                            ),
                          ),
                        ),
                      ),
                    ),
                  ),
                ),
                listPrepend(
                  $html.span(
                    listPrepend($attr.class$("control-hint"), $List$Empty$const),
                    listPrepend(
                      $html.text("Reverse ← 0 pauses → Forward"),
                      $List$Empty$const,
                    ),
                  ),
                  $List$Empty$const,
                ),
              ),
            ),
          ),
          listPrepend(
            $html.div(
              listPrepend($attr.class$("playback-controls"), $List$Empty$const),
              listPrepend(
                $html.button(
                  listPrepend(
                    $attr.class$("icon-btn"),
                    listPrepend(
                      $event.on_click(new SetSpeed("0")),
                      $List$Empty$const,
                    ),
                  ),
                  listPrepend($html.text("Pause"), $List$Empty$const),
                ),
                listPrepend(
                  $html.button(
                    listPrepend(
                      $attr.class$("icon-btn"),
                      listPrepend(
                        $event.on_click(new SetSpeed("1")),
                        $List$Empty$const,
                      ),
                    ),
                    listPrepend($html.text("Play 1×"), $List$Empty$const),
                  ),
                  listPrepend(
                    $html.button(
                      listPrepend(
                        $attr.class$("icon-btn"),
                        listPrepend(
                          $event.on_click(Msg$Reset$const),
                          $List$Empty$const,
                        ),
                      ),
                      listPrepend($html.text("Reset"), $List$Empty$const),
                    ),
                    $List$Empty$const,
                  ),
                ),
              ),
            ),
            $List$Empty$const,
          ),
        ),
      ),
    ),
  );
}

function view_scene_controls(model) {
  return $html.div(
    listPrepend($attr.class$("scene-toolbar"), $List$Empty$const),
    listPrepend(
      $html.div(
        listPrepend($attr.class$("scene-heading"), $List$Empty$const),
        listPrepend(
          $html.span(
            listPrepend($attr.class$("scene-eyebrow"), $List$Empty$const),
            listPrepend($html.text("ANIMATOR / PHASE 3"), $List$Empty$const),
          ),
          listPrepend(
            $html.h1(
              $List$Empty$const,
              listPrepend($html.text("Drawings in space"), $List$Empty$const),
            ),
            $List$Empty$const,
          ),
        ),
      ),
      listPrepend(
        $html.div(
          listPrepend(
            $attr.class$("scene-tabs"),
            listPrepend(
              $attr.attribute("aria-label", "Workspace"),
              $List$Empty$const,
            ),
          ),
          listPrepend(
            $html.button(
              listPrepend(
                $attr.class$("icon-btn"),
                listPrepend(
                  $attr.attribute(
                    "aria-pressed",
                    (() => {
                      let $ = model.scene_open;
                      if ($) {
                        return "true";
                      } else {
                        return "false";
                      }
                    })(),
                  ),
                  listPrepend(
                    $event.on_click(new SetScene(true)),
                    $List$Empty$const,
                  ),
                ),
              ),
              listPrepend($html.text("3D scene"), $List$Empty$const),
            ),
            listPrepend(
              $html.button(
                listPrepend(
                  $attr.class$("icon-btn"),
                  listPrepend(
                    $attr.attribute(
                      "aria-pressed",
                      (() => {
                        let $ = model.scene_open;
                        if ($) {
                          return "false";
                        } else {
                          return "true";
                        }
                      })(),
                    ),
                    listPrepend(
                      $event.on_click(new SetScene(false)),
                      $List$Empty$const,
                    ),
                  ),
                ),
                listPrepend($html.text("Drawing editor"), $List$Empty$const),
              ),
              $List$Empty$const,
            ),
          ),
        ),
        listPrepend(
          $html.button(
            listPrepend(
              $attr.class$("icon-btn reset-camera"),
              listPrepend(
                $event.on_click(Msg$LoadMaze$const),
                $List$Empty$const,
              ),
            ),
            listPrepend($html.text("Start maze"), $List$Empty$const),
          ),
          listPrepend(
            (() => {
              let $ = model.scene_open;
              if ($) {
                return $html.button(
                  listPrepend(
                    $attr.class$("icon-btn reset-camera"),
                    listPrepend(
                      $event.on_click(Msg$ResetCamera$const),
                      $List$Empty$const,
                    ),
                  ),
                  listPrepend($html.text("Reset camera · R"), $List$Empty$const),
                );
              } else {
                return $element.none();
              }
            })(),
            $List$Empty$const,
          ),
        ),
      ),
    ),
  );
}

function view_anim(model) {
  return $html.div(
    listPrepend($attr.class$("animation-panel"), $List$Empty$const),
    listPrepend(
      view_scene_controls(model),
      listPrepend(
        $html.div(
          listPrepend($attr.class$("drawing-controls"), $List$Empty$const),
          listPrepend(view_controls(model), $List$Empty$const),
        ),
        listPrepend(
          view_scene(model),
          listPrepend(
            $html.div(
              listPrepend($attr.class$("canvas-area"), $List$Empty$const),
              listPrepend(
                view_reveal_code(model),
                listPrepend(
                  $html.canvas(
                    listPrepend(
                      $attr.id("animation-canvas"),
                      listPrepend(
                        $attr.class$("canvas"),
                        listPrepend(
                          $attr.attribute("aria-label", "Animated drawing"),
                          $List$Empty$const,
                        ),
                      ),
                    ),
                  ),
                  listPrepend(
                    (() => {
                      let $ = model.output;
                      if ($ === "") {
                        return $element.none();
                      } else {
                        return $html.pre(
                          listPrepend(
                            $attr.class$("output error-output"),
                            listPrepend(
                              $attr.attribute("role", "alert"),
                              $List$Empty$const,
                            ),
                          ),
                          listPrepend(
                            $html.text(model.output),
                            $List$Empty$const,
                          ),
                        );
                      }
                    })(),
                    $List$Empty$const,
                  ),
                ),
              ),
            ),
            $List$Empty$const,
          ),
        ),
      ),
    ),
  );
}

export function view(model) {
  let _block;
  let $ = model.scene_open;
  let $1 = model.code_open;
  if ($) {
    _block = "app scene-open code-hidden";
  } else if ($1) {
    _block = "app";
  } else {
    _block = "app code-hidden";
  }
  let app_class = _block;
  return $html.div(
    listPrepend($attr.class$(app_class), $List$Empty$const),
    listPrepend(
      $html.div(
        listPrepend($attr.class$("code-col"), $List$Empty$const),
        listPrepend($editor.view_panel(Msg$ToggleCode$const), $List$Empty$const),
      ),
      listPrepend(view_anim(model), $List$Empty$const),
    ),
  );
}

export function main() {
  let app = $lustre.application(init, update, view);
  let $ = $lustre.start(app, "#app", undefined);
  if (!($ instanceof Ok)) {
    throw makeError(
      "let_assert",
      FILEPATH,
      "app",
      478,
      "main",
      "Pattern match failed, no pattern matched the value.",
      {
        value: $,
        start: 15213,
        end: 15262,
        pattern_start: 15224,
        pattern_end: 15229
      }
    )
  }
  return undefined;
}
