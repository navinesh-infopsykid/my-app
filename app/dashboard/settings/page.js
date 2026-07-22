"use client"
import { useRouter } from "next/navigation";

export default function Settings() {
    const router = useRouter();

    const back = ()=>{
        router.push('/dashboard')
    }
  return (
    <div className="flex min-h-screen flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
       
       <button onClick={back} className="bg-blue-500 rounded text-white font-bold py-2 px-4">
        Back
       </button>
       <h1 className="text-2xl">Setttings</h1>
        
      </main>
    </div>
  );
}
