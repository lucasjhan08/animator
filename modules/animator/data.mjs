
import * as $json from "../gleam_json/gleam/json.mjs";
import * as $decode from "../gleam_stdlib/gleam/dynamic/decode.mjs";
import * as $list from "../gleam_stdlib/gleam/list.mjs";
import * as $result from "../gleam_stdlib/gleam/result.mjs";
import {
  storageGet as storage_get,
  storageSet as storage_set,
  promptDrawingName as prompt_drawing_name,
} from "./data_ffi.mjs";
import * as $examples from "./examples.mjs";
import {
  Ok,
  Empty as $Empty,
  List$Empty$const as $List$Empty$const,
  prepend as listPrepend,
  CustomType as $CustomType,
  makeError,
} from "./gleam.mjs";
import * as $maze from "./maze.mjs";

export { prompt_drawing_name, storage_get, storage_set };

const FILEPATH = "src/data.gleam";

export class Library extends $CustomType {
  constructor(selected, drawings) {
    super();
    this.selected = selected;
    this.drawings = drawings;
  }
}
export const Library$Library = (selected, drawings) =>
  new Library(selected, drawings);
export const Library$isLibrary = (value) => value instanceof Library;
export const Library$Library$selected = (value) => value.selected;
export const Library$Library$0 = (value) => value.selected;
export const Library$Library$drawings = (value) => value.drawings;
export const Library$Library$1 = (value) => value.drawings;

const storage_key = "animator.library.v1";

export function initial() {
  let $ = $examples.all;
  let name;
  if ($ instanceof $Empty) {
    throw makeError(
      "let_assert",
      FILEPATH,
      "data",
      17,
      "initial",
      "Pattern match failed, no pattern matched the value.",
      { value: $, start: 357, end: 399, pattern_start: 368, pattern_end: 384 }
    )
  } else {
    name = $.head[0];
  }
  return new Library(name, $examples.all);
}

export function source(library) {
  let _pipe = library.drawings;
  let _pipe$1 = $list.key_find(_pipe, library.selected);
  return $result.unwrap(_pipe$1, "");
}

export function set_source(library, text) {
  return new Library(
    library.selected,
    $list.map(
      library.drawings,
      (entry) => {
        let $ = entry[0] === library.selected;
        if ($) {
          return [entry[0], text];
        } else {
          return entry;
        }
      },
    ),
  );
}

function with_maze(library) {
  let $ = $list.key_find(library.drawings, "maze");
  if ($ instanceof Ok) {
    return library;
  } else {
    return new Library(
      "maze",
      $list.append(
        library.drawings,
        listPrepend(["maze", $maze.source], $List$Empty$const),
      ),
    );
  }
}

export function load() {
  let drawing_decoder = $decode.field(
    "name",
    $decode.string,
    (name) => {
      return $decode.field(
        "source",
        $decode.string,
        (source) => { return $decode.success([name, source]); },
      );
    },
  );
  let library_decoder = $decode.field(
    "selected",
    $decode.string,
    (selected) => {
      return $decode.field(
        "drawings",
        $decode.list(drawing_decoder),
        (drawings) => {
          return $decode.success(new Library(selected, drawings));
        },
      );
    },
  );
  let restored = $result.try$(
    storage_get(storage_key),
    (text) => {
      let _pipe = $json.parse(text, library_decoder);
      return $result.map_error(_pipe, (_) => { return undefined; });
    },
  );
  if (restored instanceof Ok) {
    let library = restored[0];
    let names = $list.map(library.drawings, (entry) => { return entry[0]; });
    let $ = (((library.selected !== "") && $list.contains(
      names,
      library.selected,
    )) && !$list.contains(names, "")) && ($list.length($list.unique(names)) === $list.length(
      names,
    ));
    if ($) {
      return with_maze(library);
    } else {
      return initial();
    }
  } else {
    return initial();
  }
}

export function save(library) {
  let _pipe = $json.object(
    listPrepend(
      ["selected", $json.string(library.selected)],
      listPrepend(
        [
          "drawings",
          $json.array(
            library.drawings,
            (entry) => {
              return $json.object(
                listPrepend(
                  ["name", $json.string(entry[0])],
                  listPrepend(
                    ["source", $json.string(entry[1])],
                    $List$Empty$const,
                  ),
                ),
              );
            },
          ),
        ],
        $List$Empty$const,
      ),
    ),
  );
  let _pipe$1 = $json.to_string(_pipe);
  return ((_capture) => { return storage_set(storage_key, _capture); })(_pipe$1);
}
