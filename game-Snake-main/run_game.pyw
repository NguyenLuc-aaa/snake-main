import os
import sys
import ctypes

def main():
    base_dir = os.path.dirname(os.path.abspath(__file__))
    html_path = os.path.join(base_dir, 'index.html').replace('\\', '/')
    icon_path = os.path.join(base_dir, 'icon.ico')

    # Register AppUserModelID for Windows Taskbar
    try:
        myappid = 'minh.neonsnake.cyberpunk.v2'
        ctypes.windll.shell32.SetCurrentProcessExplicitAppUserModelID(myappid)
    except Exception:
        pass

    import webview

    def set_window_icon():
        # Set icon for native window
        try:
            WM_SETICON = 0x80
            ICON_SMALL = 0
            ICON_BIG = 1
            LR_LOADFROMFILE = 0x0010
            IMAGE_ICON = 1
            if os.path.exists(icon_path):
                hicon = ctypes.windll.user32.LoadImageW(
                    None, icon_path, IMAGE_ICON, 0, 0, LR_LOADFROMFILE
                )
                if hicon:
                    hwnd = ctypes.windll.user32.FindWindowW(None, 'Neon Snake - Rắn Săn Mồi Cyberpunk')
                    if hwnd:
                        ctypes.windll.user32.SendMessageW(hwnd, WM_SETICON, ICON_SMALL, hicon)
                        ctypes.windll.user32.SendMessageW(hwnd, WM_SETICON, ICON_BIG, hicon)
        except Exception:
            pass

    window = webview.create_window(
        'Neon Snake - Rắn Săn Mồi Cyberpunk',
        url=f'file:///{html_path}',
        width=740,
        height=880,
        resizable=True,
        min_size=(480, 560),
        background_color='#080a14'
    )

    webview.start(func=set_window_icon)

if __name__ == '__main__':
    main()
