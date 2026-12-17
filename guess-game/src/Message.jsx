function Message({ message, isWin }) {
    if (!message) return null;

    return (
        <div className={isWin ? 'msg win' : 'msg'}>
            {message}
        </div>
    );
}

export default Message;
