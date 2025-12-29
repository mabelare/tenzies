export default function Die(props) {
  return (
    <div
      onClick={props.hold}
      className={`w-12 h-12 flex items-center justify-center rounded-lg cursor-pointer text-xl
        font-bold ${props.isHeld ? "bg-green-400" : "bg-gray-200"}`}
    >
      {props.value}
    </div>
  );
}
