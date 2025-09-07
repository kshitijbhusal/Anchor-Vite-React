// utils/getAnchorProgram.ts
import { AnchorProvider, Program, type Idl } from "@project-serum/anchor";
import idl from "../idl.json";
import { Connection, PublicKey } from "@solana/web3.js";

export const PROGRAM_ID = new PublicKey(
  (idl as any).metadata?.address ?? "Awn86VJSY4PW48dpGeDtXNsbiQZqcrfNgamobE6ER8sJ"
);

export const getAnchorProgram = (connection: Connection, wallet: any) => {
  const provider = new AnchorProvider(connection, wallet, {
    preflightCommitment: "processed",
  });
  return new Program(idl as Idl, PROGRAM_ID, provider);
};





//App.tsx 
// const { connection } = useConnection();
// const wallet = useAnchorWallet();

// const program = getAnchorProgram(connection, wallet);
// console.log('program is this ', program)
