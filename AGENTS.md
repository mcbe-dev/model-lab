# Blockbench modeling and texture delivery

Keep shared guides at the repository root and project skills under .agents/skills/. Follow [.agents/skills/bedrock-art/SKILL.md](.agents/skills/bedrock-art/SKILL.md). Keep MCP development and service management outside this repository.

Name each top-level deliverable directory after the full product in snake_case. Keep only current sources, exports and previews. Remove obsolete versions and comparison images. Link each directory from the root README. In each product README.md, introduce the product and embed its textured 3D render, directional views, enlarged texture, separate icon when available and playable GIF for flipbooks or moving animations. Use relative paths.

Prefer the modelling-blockbench MCP for controlling the editor. The MCP source and guide are in ../blockbench-mcp. If the tools are unavailable in this session, run node ../blockbench-mcp/bridge.mjs bb_status or another documented command from the signed-in user session. Distinguish saved projects from unsaved editor tabs. Close Blockbench only on explicit request.

Include both an enlarged texture preview and a textured 3D render inline in the final chat whenever creating or changing models or textures. Include a separate icon preview when available. Mobile readers should be able to review the images directly in chat.
