import { useColor } from "./ZColorStore";

function ZColor() {
    const { color, redColor, greenColor, blueColor } = useColor();
    return (
        <>
            <h1>ZColor</h1>
            <div style={{ height:"200px",width:"200px",background: color }}></div>
            <button onClick={() => redColor()}>change red</button>
            <button onClick={() => greenColor()}>change green</button>
            <button onClick={() => blueColor()}>change blue</button>
        </>
    );
}

export default ZColor;
