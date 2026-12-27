# Author: Gabriel Nogueira
# E-mail: gabrielscnogueira@gmail.com

# If not running interactively, don't do anything
[[ $- != *i* ]] && return

#############################################
# Bash Aliases
#############################################
alias ls='ls --color=auto'
alias grep='grep --color=auto'
alias cdt='cd /tmp'
alias e='emacsclient -nw'

#############################################
# Environment Variables
#############################################
export EDITOR="vim"
export PAGER="less"
export STOW_DIR="$HOME/.dotfiles"

#############################################
# Prompt configurations 
#############################################

# Sets the prompt to show the username, hostname, and current working directory in color
PS1='\[\e[1;32m\]\u@\h\[\e[0m\] \[\e[1;34m\]\w\[\e[0m\]\$ '


