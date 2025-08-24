type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement>;

export default function Button({ className = "", ...props }: ButtonProps) {
  return (
    <button
      className={
        "rounded-xl px-4 py-2 border hover:bg-gray-50 active:scale-[0.99] " + className
      }
      {...props}
    />
  );
}
