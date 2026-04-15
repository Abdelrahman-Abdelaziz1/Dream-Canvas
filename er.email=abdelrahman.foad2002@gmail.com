filter.lfs.required=true
filter.lfs.clean=git-lfs clean -- %f
filter.lfs.smudge=git-lfs smudge -- %f
filter.lfs.process=git-lfs filter-process
user.name=Mosh Hamedani
user.email=abdelrahman.foad2002@gmail.com
core.editor=code --wait
core.autocrlf=true
