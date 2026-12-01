import React, { useRef } from "react";

// Inclinaison 3D qui suit la souris. Le CSS la neutralise si les animations sont réduites.
function Tilt({ as: Tag = "div", className, max = 9, children, ...props }) {
  const ref = useRef(null);

  const move = (event) => {
    if (event.pointerType && event.pointerType !== "mouse") return;
    const box = ref.current.getBoundingClientRect();
    const x = (event.clientX - box.left) / box.width;
    const y = (event.clientY - box.top) / box.height;
    const { style } = ref.current;
    style.setProperty("--ry", `${((x - 0.5) * 2 * max).toFixed(2)}deg`);
    style.setProperty("--rx", `${((0.5 - y) * 2 * max).toFixed(2)}deg`);
    style.setProperty("--gx", `${(x * 100).toFixed(1)}%`);
    style.setProperty("--gy", `${(y * 100).toFixed(1)}%`);
  };

  const reset = () => ["--rx", "--ry"].forEach((name) => ref.current.style.removeProperty(name));

  return (
    <Tag {...props} ref={ref} className={`tilt ${className || ""}`} onPointerMove={move} onPointerLeave={reset}>
      <span className="tilt-plane">{children}</span>
    </Tag>
  );
}

export default Tilt;
