$GitExe = "C:\Program Files\Git\cmd\git.exe"
& $GitExe config --global user.email "hello@mktharunsai.com"
& $GitExe config --global user.name "M K Tharun Sai"
& $GitExe init
& $GitExe add .
& $GitExe commit -m "Initial commit"
& $GitExe branch -M main
& $GitExe remote add origin https://github.com/tharunayon/portfolio.git
& $GitExe push -u origin main
