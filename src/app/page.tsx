import AirdropForm from "@/components/AirdropForm";

export default function Home() {
  return (
    <div className="min-h-screen">
      <main className="p-4">
        {/* El resto de tu aplicación va aquí */}
        <p>Bienvenido a tsender</p>
        <AirdropForm />
      </main>
    </div>
  );
}