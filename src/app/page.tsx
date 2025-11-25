"use client"
import SeedPhrase from "@/components/SeedPhrase/SeedPhrase";
import "./styles.css";
import { Button } from "@/components/ui/button";
import { Wallet } from "ethers";
export default function Home() {


  return (
    <div className="root-wrapper">
      <div className="root_button-container">
        <Button onClick={(e) => {}} className="root_button">Generate a seed phrase</Button>
        <Button className="root_button">Already have a seed phrase</Button>
      </div>

      <SeedPhrase/>
    </div>
  );
}
