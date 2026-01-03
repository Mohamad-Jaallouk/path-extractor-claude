# Changelog

All notable changes to the "Path Extractor for Claude Code" extension will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.1.0] - 2025-01-07

### 🎯 New Features

#### Added
- **Multiple selection support**: Select multiple folders and/or files at once (Ctrl/Cmd+Click)
- **File selection**: Now works on individual files, not just folders
- **Mixed selection**: Can select both files and folders together
- **Duplicate removal**: Automatically removes duplicate paths when selections overlap
- **Sorted output**: Paths are now sorted alphabetically for better organization

### Example
Select `folder1`, `folder2`, and `file.ts` together → Extract all paths from both folders plus the individual file in one operation!

## [1.0.1] - 2025-01-07

### 🔧 Improved

#### Changed
- **Full relative paths from workspace root**: Now extracts complete relative paths from workspace root (e.g., `@apps/web/app/dashboard/_components/file.tsx`) instead of just folder name paths (e.g., `@_components/file.tsx`)
- This provides better context for AI assistants to understand the project structure

## [1.0.0] - 2025-01-07

### 🎉 Initial Release

#### Added
- ✨ Right-click context menu for folders in VS Code Explorer
- 📁 Recursive file path extraction from selected folders
- 📋 Automatic copying to clipboard with @ prefix
- 🚀 Optimized for Claude Code batch file operations
- ⚡ Instant processing without UI interruptions
- 📝 Support for deeply nested folder structures

#### Why This Extension?
Born from the realization that Claude Code (and other AI assistants) perform significantly better when referencing multiple files in batch operations rather than one-by-one. This extension makes that workflow seamless.

#### Technical Details
- Minimum VS Code version: 1.74.0
- No external dependencies in production
- Lightweight and fast implementation
- Cross-platform compatibility (Windows, macOS, Linux)

---

## Future Roadmap

### Planned Features
- [ ] Custom prefix options (not just @)
- [ ] File type filtering (e.g., only .js/.ts files)
- [ ] Ignore patterns support (.gitignore style)
- [ ] Multiple selection support
- [ ] Export to file option
- [ ] Keyboard shortcut support
- [ ] Statistics (number of files, total size, etc.)
- [ ] Integration with other AI coding assistants

### Under Consideration
- Pattern matching for file names
- Custom output formats
- Workspace-wide path extraction
- Path transformation options

---

## Contributing

Found a bug or have a feature request? Please open an issue on [GitHub](https://github.com/YOUR_USERNAME/path-extractor-vscode/issues)!

---

*"Trust me bro" benchmark certified ✅*