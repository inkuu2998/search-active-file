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

  const statusBarItem = vscode.window.createStatusBarItem(vscode.StatusBarAlignment.Left, 0);
  statusBarItem.command = 'findInCurrentFile.search';
  statusBarItem.text = '$(search) Find in This File';
  statusBarItem.tooltip = '搜索当前文件';
  statusBarItem.show();
  context.subscriptions.push(statusBarItem);
}
