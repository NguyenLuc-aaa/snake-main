Set WshShell = CreateObject("WScript.Shell")
Set fso = CreateObject("Scripting.FileSystemObject")
currentDir = fso.GetParentFolderName(WScript.ScriptFullName)
htmlPath = "file:///" & Replace(currentDir, "\", "/") & "/index.html"
profilePath = currentDir & "\.app_profile"

edgePath1 = "C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe"
edgePath2 = "C:\Program Files\Microsoft\Edge\Application\msedge.exe"
chromePath = "C:\Program Files\Google\Chrome\Application\chrome.exe"

If fso.FileExists(edgePath1) Then
    WshShell.Run """" & edgePath1 & """ --app=""" & htmlPath & """ --user-data-dir=""" & profilePath & """ --window-size=740,880", 1, False
ElseIf fso.FileExists(edgePath2) Then
    WshShell.Run """" & edgePath2 & """ --app=""" & htmlPath & """ --user-data-dir=""" & profilePath & """ --window-size=740,880", 1, False
ElseIf fso.FileExists(chromePath) Then
    WshShell.Run """" & chromePath & """ --app=""" & htmlPath & """ --user-data-dir=""" & profilePath & """ --window-size=740,880", 1, False
Else
    WshShell.Run """" & currentDir & "\index.html""", 1, False
End If
