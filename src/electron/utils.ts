export function isDev(): boolean {
    return process.env.Node_ENV === 'development';
}