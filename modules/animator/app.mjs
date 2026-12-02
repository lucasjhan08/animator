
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
import * as $parser from "./parser.mjs";
import * as $pattern_demo from "./pattern_demo.mjs";
import * as $render from "./render.mjs";
import * as $shape from "./shape.mjs";

const FILEPATH = "src/app.gleam";

export class Model extends $CustomType {
  constructor(source, code_open, output, library, shape_slider, speed, menu_revision, pattern_mode, tile_size) {
    super();
    this.source = source;
    this.code_open = code_open;
    this.output = output;
    this.library = library;
    this.shape_slider = shape_slider;
    this.speed = speed;
    this.menu_revision = menu_revision;
    this.pattern_mode = pattern_mode;
    this.tile_size = tile_size;
  }
}
export const Model$Model = (source, code_open, output, library, shape_slider, speed, menu_revision, pattern_mode, tile_size) =>
  new Model(source,
  code_open,
  output,
  library,
  shape_slider,
  speed,
  menu_revision,
  pattern_mode,
  tile_size);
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
export const Model$Model$pattern_mode = (value) => value.pattern_mode;
export const Model$Model$7 = (value) => value.pattern_mode;
export const Model$Model$tile_size = (value) => value.tile_size;
export const Model$Model$8 = (value) => value.tile_size;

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

export class SetPattern extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SetPattern = ($0) => new SetPattern($0);
export const Msg$isSetPattern = (value) => value instanceof SetPattern;
export const Msg$SetPattern$0 = (value) => value[0];

export class SetTileSize extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SetTileSize = ($0) => new SetTileSize($0);
export const Msg$isSetTileSize = (value) => value instanceof SetTileSize;
export const Msg$SetTileSize$0 = (value) => value[0];

export class LoadPatternDemo extends $CustomType {}
export const Msg$LoadPatternDemo$const = new LoadPatternDemo();
export const Msg$LoadPatternDemo = () => Msg$LoadPatternDemo$const;
export const Msg$isLoadPatternDemo = (value) =>
  value instanceof LoadPatternDemo;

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
      "original",
      180,
    ),
    $effect.from(
      (dispatch) => { return dispatch(new LoadLibrary($data.load())); },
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
      model.pattern_mode,
      model.tile_size,
    ),
    $effect.from(
      (_) => {
        if (save) {
          $data.save(model.library);
        } else {
          undefined;
        }
        $render.set_drawing(paths);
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
      model.pattern_mode,
      model.tile_size,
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
        model.pattern_mode,
        model.tile_size,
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
        model.pattern_mode,
        model.tile_size,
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
      model.pattern_mode,
      model.tile_size,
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
          model.pattern_mode,
          model.tile_size,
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
          model.pattern_mode,
          model.tile_size,
        ),
        $effect.from((_) => { return $render.set_speed(speed); }),
      ];
    } else {
      return [model, $effect.none()];
    }
  } else if (msg instanceof Reset) {
    return [model, $effect.from((_) => { return $render.reset_clock(); })];
  } else if (msg instanceof SetPattern) {
    let mode = msg[0];
    let _block;
    let $ = $list.contains(
      listPrepend(
        "grid",
        listPrepend(
          "mirror",
          listPrepend("rotate", listPrepend("both", $List$Empty$const)),
        ),
      ),
      mode,
    );
    if ($) {
      _block = mode;
    } else {
      _block = "original";
    }
    let mode$1 = _block;
    return [
      new Model(
        model.source,
        model.code_open,
        model.output,
        model.library,
        model.shape_slider,
        model.speed,
        model.menu_revision,
        mode$1,
        model.tile_size,
      ),
      $effect.from(
        (_) => { return $render.set_pattern(mode$1, model.tile_size); },
      ),
    ];
  } else if (msg instanceof SetTileSize) {
    let value = msg[0];
    let $ = $int.parse(value);
    if ($ instanceof Ok) {
      let size = $[0];
      let size$1 = $int.clamp(size, 80, 320);
      return [
        new Model(
          model.source,
          model.code_open,
          model.output,
          model.library,
          model.shape_slider,
          model.speed,
          model.menu_revision,
          model.pattern_mode,
          size$1,
        ),
        $effect.from(
          (_) => { return $render.set_pattern(model.pattern_mode, size$1); },
        ),
      ];
    } else {
      return [model, $effect.none()];
    }
  } else {
    let name = "woven_pinwheel";
    let _block;
    let $ = $list.key_find(model.library.drawings, name);
    if ($ instanceof Ok) {
      _block = model.library.drawings;
    } else {
      _block = $list.append(
        model.library.drawings,
        listPrepend([name, $pattern_demo.source], $List$Empty$const),
      );
    }
    let drawings = _block;
    return open_library(model, new $data.Library(name, drawings));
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

function view_pattern_controls(model) {
  return $html.div(
    listPrepend($attr.class$("controls pattern-controls"), $List$Empty$const),
    listPrepend(
      $html.div(
        listPrepend($attr.class$("library-control"), $List$Empty$const),
        listPrepend(
          $html.label(
            listPrepend($attr.for$("pattern-mode"), $List$Empty$const),
            listPrepend($html.text("Pattern studio"), $List$Empty$const),
          ),
          listPrepend(
            $html.select(
              listPrepend(
                $attr.id("pattern-mode"),
                listPrepend(
                  $attr.value(model.pattern_mode),
                  listPrepend(
                    $event.on_change((var0) => { return new SetPattern(var0); }),
                    $List$Empty$const,
                  ),
                ),
              ),
              $list.map(
                listPrepend(
                  ["original", "Original drawing"],
                  listPrepend(
                    ["grid", "Repeating grid"],
                    listPrepend(
                      ["mirror", "Alternating mirrors"],
                      listPrepend(
                        ["rotate", "Quarter-turn rotations"],
                        listPrepend(
                          ["both", "Mirrors + rotations"],
                          $List$Empty$const,
                        ),
                      ),
                    ),
                  ),
                ),
                (option) => {
                  return $html.option(
                    listPrepend(
                      $attr.value(option[0]),
                      listPrepend(
                        $attr.selected(model.pattern_mode === option[0]),
                        $List$Empty$const,
                      ),
                    ),
                    option[1],
                  );
                },
              ),
            ),
            $List$Empty$const,
          ),
        ),
      ),
      listPrepend(
        $html.div(
          listPrepend($attr.class$("slider-control"), $List$Empty$const),
          listPrepend(
            $html.label(
              listPrepend($attr.for$("tile-size"), $List$Empty$const),
              listPrepend(
                $html.text(
                  ("Tile size · " + $int.to_string(model.tile_size)) + " px",
                ),
                $List$Empty$const,
              ),
            ),
            listPrepend(
              $html.input(
                listPrepend(
                  $attr.id("tile-size"),
                  listPrepend(
                    $attr.type_("range"),
                    listPrepend(
                      $attr.attribute("min", "80"),
                      listPrepend(
                        $attr.attribute("max", "320"),
                        listPrepend(
                          $attr.attribute("step", "10"),
                          listPrepend(
                            $attr.value($int.to_string(model.tile_size)),
                            listPrepend(
                              $attr.disabled(model.pattern_mode === "original"),
                              listPrepend(
                                $event.on_input(
                                  (var0) => { return new SetTileSize(var0); },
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
          $html.button(
            listPrepend(
              $attr.class$("icon-btn"),
              listPrepend(
                $event.on_click(Msg$LoadPatternDemo$const),
                $List$Empty$const,
              ),
            ),
            listPrepend($html.text("Load pinwheel demo"), $List$Empty$const),
          ),
          listPrepend(
            $html.span(
              listPrepend(
                $attr.class$("pattern-hint control-hint"),
                $List$Empty$const,
              ),
              listPrepend(
                $html.text(
                  "Repeat your drawing edge to edge. Change symmetry as it draws; Reset replays it.",
                ),
                $List$Empty$const,
              ),
            ),
            $List$Empty$const,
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
            listPrepend($attr.class$("slider-control"), $List$Empty$const),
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

function view_anim(model) {
  return $html.div(
    listPrepend($attr.class$("animation-panel"), $List$Empty$const),
    listPrepend(
      view_controls(model),
      listPrepend(
        view_pattern_controls(model),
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
                      $attr.class$(
                        (() => {
                          let $ = model.pattern_mode;
                          if ($ === "original") {
                            return "canvas";
                          } else {
                            return "canvas pattern-canvas";
                          }
                        })(),
                      ),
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
                        listPrepend($html.text(model.output), $List$Empty$const),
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
  );
}

export function view(model) {
  let _block;
  let $ = model.code_open;
  if ($) {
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
      448,
      "main",
      "Pattern match failed, no pattern matched the value.",
      {
        value: $,
        start: 14302,
        end: 14351,
        pattern_start: 14313,
        pattern_end: 14318
      }
    )
  }
  return undefined;
}
