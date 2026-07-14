import Background from "../Background/Background";
import FloatingElements from "../Floating/FloatingElements";

export default function Layout({ children }) {
  return (
    <>
      <Background />
      <FloatingElements />

      <main className="relative z-10">
        {children}
      </main>
    </>
  );
}