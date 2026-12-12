# Canvas workspace

These files are the project's Design and Asset Canvas. Read the canvas with canvas_read and change boards with canvas_edit, which fill in IDs, defaults and layout, keep references whole and check each change; the editor shows it at once. Don't write board files by hand.

- index.json lists boards, documents, and the main document. Keep IDs stable; names and titles may change.
- boards/<id>.json contains nodes and their content. Every node may have a title and a description of its purpose. Document bodies live in documents/<id>.md, referenced by documentId.
- Give nodes meaningful titles. Descriptions explain their intended role; do not describe unseen image pixels as verified facts.
- editor/<board-id>.json stores positions and zoom. New nodes are placed automatically; layout edits are only needed when the user asks to arrange the canvas.
- assets.json maps asset IDs to names, workspace-relative paths, optional descriptions and generation prompts. Use the same ID for the same asset across boards. References with type "library" resolve through this manifest. libraryAssetId records provenance; local files remain usable without the Library.
- Read actual image files with read when judging their appearance. A name, description, or generation prompt is not proof of what the image shows.
- promptSource references a text or document node. images, references, and source declare media dependencies; their canvas lines are derived. Do not duplicate these relationships in edges.
- To add a local image, place it under assets/, add its path to assets.json, and reference its ID from an asset node or a generation node.
- Do not trigger generation merely by editing a prompt or adding a reference. When generation is requested, use generate_canvas_media with the saved boardId and nodeId; it uses the node settings and shared generation history.
- Removing a node or board keeps its documents and assets. Remove references to a deleted node from the same board.
- An editor-context block identifies the current board and selected nodes. Read the referenced files before editing, and preserve other user changes.

## Asset records

canvas/assets.json is no longer read. Asset IDs, names and workspace-relative paths are recorded in .ohmygame/assets.json as `{ "version": 2, "assets": { "<id>": { "name", "path", ... } } }`; where this file says assets.json, use that file.
