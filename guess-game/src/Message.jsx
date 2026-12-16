function Message({ message, isError, isWin }) {
    if (!message) return null;

    let className = 'message';
    if (isError) className += ' message--error';
    if (isWin) className += ' message--win';

    return <div className={className}>{message}</div>;
}

export default Message;
