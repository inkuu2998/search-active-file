import * as vscode from 'vscode';

export function activate(context: vscode.ExtensionContext) {
  const disposable = vscode.commands.registerCommand('findInCurrentFile.search', () => {
    const editor = vscode.window.activeTextEditor;
    if (!editor) {
      vscode.window.showWarningMessage('没有打开的文件');
      return;
    }

    const relativePath = vscode.workspace.asRelativePath(editor.document.uri);
    vscode.commands.executeCommand('workbench.action.findInFiles', {
      filesToInclude: relativePath,
    });
  });

  context.subscriptions.push(disposable);
}
