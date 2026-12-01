export default function Timestamp({ unix }) {
    // Multiply by 1000 to convert seconds to milliseconds
    const date = new Date(unix * 1000);

    // Format into a readable string
    const formattedDate = date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
    });

    return <span>{formattedDate}</span>;
}