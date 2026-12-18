export default function Todo({ children = 'TODO' }: { children?: string }) {
  return <span className="todo-badge">{children}</span>;
}
