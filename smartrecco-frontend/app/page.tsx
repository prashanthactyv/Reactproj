import HeaderText from "@/app/HeaderText"
import InputForm from "@/app/InputForm"
import Navbar from "@/app/Navbar";

export default function Home() {
  return (
    <section className="min-h-screen bg-gradient flex">
      <section className="flex flex-col items-center max-w-[1200px] mx-auto flex-1">
        <Navbar/>
        <HeaderText/>
        <InputForm/>
      </section>
    </section>
  );
}