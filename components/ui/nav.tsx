import { auth, signOut } from "@/auth";
import { Button } from "./button";
import Navbar from "./nav-bar";
import { redirect } from "next/navigation";
import { connection } from "next/server";

export default async function Nav(){
  await connection();
    const session = await auth();
    async function handleLogout() {
      'use server'
      if(!session){
        redirect("/login");
      }
      console.log("\n\n========== SignOut ==========\n\n");
      await signOut({
          redirectTo: "/login",
      });
  }
  
    return (
      <Navbar>
        <div className="flex">
                <form action={handleLogout}>
                    <Button
                        type="submit"
                        variant="outline"
                        className="p-5"
                    >
                        {session?"Logout":"Login"}
                    </Button>
                </form>
        </div>
        </Navbar>
    );
  }

  