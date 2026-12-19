import { Loader } from "@/components/ui/loader";

export default function Loading() {
  return (
    <div
      role="status"
      aria-label="Loading"
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 2147483647,
        backgroundColor: "#FAF9F6",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Loader size={28} style={{ color: "#A81010" }} />
    </div>
  );
}
