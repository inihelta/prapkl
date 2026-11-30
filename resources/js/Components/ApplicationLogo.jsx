export default function ApplicationLogo({
    className = "h-9 w-auto",
    ...props
}) {
    return (
        <img
            src="/ukslogo.svg"
            alt="App Logo"
            className={className}
            {...props}
        />
    );
}
