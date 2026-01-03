const vscode = require('vscode');
const path = require('path');
const fs = require('fs');

function activate(context) {
    console.log('Path Extractor extension is now active!');

    let disposable = vscode.commands.registerCommand('path-extractor.extractPaths', async (uri, uris) => {
        // Handle multiple selections - uris array contains all selected items
        // If no multi-selection, fall back to single uri
        const selectedUris = uris && uris.length > 0 ? uris : (uri ? [uri] : []);
        
        if (selectedUris.length === 0) {
            vscode.window.showErrorMessage('Please select one or more files/folders in the explorer');
            return;
        }

        const allPaths = [];
        
        try {
            for (const selectedUri of selectedUris) {
                const itemPath = selectedUri.fsPath;
                const stat = await fs.promises.stat(itemPath);
                
                // Get the workspace folder
                const workspaceFolder = vscode.workspace.getWorkspaceFolder(selectedUri);
                let relativePath;
                
                if (workspaceFolder) {
                    // Get relative path from workspace root
                    relativePath = path.relative(workspaceFolder.uri.fsPath, itemPath).replace(/\\/g, '/');
                    // Handle case where item is workspace root
                    if (relativePath === '') {
                        relativePath = path.basename(itemPath);
                    }
                } else {
                    // Fallback to just name if no workspace
                    relativePath = path.basename(itemPath);
                }
                
                if (stat.isDirectory()) {
                    // It's a folder - get all files recursively
                    const folderPaths = await getAllFilePaths(itemPath, relativePath);
                    allPaths.push(...folderPaths);
                } else if (stat.isFile()) {
                    // It's a file - add it directly
                    allPaths.push(relativePath);
                }
            }
            
            if (allPaths.length === 0) {
                vscode.window.showInformationMessage('No files found in the selected items');
                return;
            }

            // Remove duplicates and sort
            const uniquePaths = [...new Set(allPaths)].sort();
            const pathsWithAt = uniquePaths.map(p => '@' + p);
            const content = pathsWithAt.join('\n');
            
            await vscode.env.clipboard.writeText(content);
            vscode.window.showInformationMessage(`Extracted ${uniquePaths.length} file paths from ${selectedUris.length} selected item(s) and copied to clipboard!`);
            
        } catch (error) {
            vscode.window.showErrorMessage(`Error extracting paths: ${error.message}`);
        }
    });

    context.subscriptions.push(disposable);
}

async function getAllFilePaths(dirPath, baseName, relativePath = '') {
    const paths = [];
    
    try {
        const items = await fs.promises.readdir(dirPath, { withFileTypes: true });
        
        for (const item of items) {
            const itemPath = path.join(dirPath, item.name);
            const relativeItemPath = relativePath ? path.join(relativePath, item.name) : item.name;
            const fullRelativePath = path.join(baseName, relativeItemPath);
            
            if (item.isDirectory()) {
                const subPaths = await getAllFilePaths(itemPath, baseName, relativeItemPath);
                paths.push(...subPaths);
            } else if (item.isFile()) {
                paths.push(fullRelativePath.replace(/\\/g, '/'));
            }
        }
    } catch (error) {
        console.error(`Error reading directory ${dirPath}: ${error.message}`);
    }
    
    return paths;
}

function deactivate() {}

module.exports = {
    activate,
    deactivate
};