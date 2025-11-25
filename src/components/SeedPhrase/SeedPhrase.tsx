"use client";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { useState } from "react";
import { Wallet } from "ethers";

import "./styles.css";

type SeedPhraseProps = {
  seedWords?: string[];
};

const SeedPhrase = ({ seedWords }: SeedPhraseProps) => {
  const [words, setWords] = useState<string[]>(
    seedWords ? seedWords : Array(12).fill("")
  );

  const onChangeHandler = (
    index: number,
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    try {
      let newWords = words;
      newWords[index] = e.target.value;
      setWords((prev) => [...newWords]);
    } catch (err) {
      console.error("Error updating seed phrase word:", err);
    }
  };

  return (
    <div className="seed-phrase_container space-y-2">
      
      {seedWords ? (
        <>
          <Label>Here's your 12-word seed phrase</Label>
          <Label className="text-red-800">
            Make sure to write it down and keep it safe!
          </Label>
        </>
      ) : (
        <>
          <Label>Enter your 12-word seed phrase</Label>
          <Label className="text-red-800">Make sure no one is watching!</Label>
        </>
      )}

      <div className="grid grid-cols-3 gap-3">
        {words.map((_, i) => (
          <div key={i} className="flex items-center space-x-2">
            <span className="text-sm text-muted-foreground w-4 text-right">
              {i + 1}.
            </span>
            <Input
              placeholder={`Word ${i + 1}`}
              className="flex-1"
              value={words[i]}
              disabled={seedWords && true}
              onChange= {(e) => {onChangeHandler(i, e)}}
            />
          </div>
        ))}
      </div>
    </div>
  );
};


export default SeedPhrase;
