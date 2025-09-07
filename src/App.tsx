import { useAnchorWallet, useConnection, } from "@solana/wallet-adapter-react";
import { PublicKey, SystemProgram } from "@solana/web3.js";
import { WalletMultiButton } from "@solana/wallet-adapter-react-ui";
import { AnchorProvider, Program } from "@project-serum/anchor";

import idl from "../idl.json"


import {useProgram} from "../hooks/useProgram"




export default function MyComponent() {

  // const { connection } = useConnection()
  const wallet = useAnchorWallet()
  const PROGRAM_ID = new PublicKey("Awn86VJSY4PW48dpGeDtXNsbiQZqcrfNgamobE6ER8sJ");

  // const getProgram = () => {
  //   const provider = new AnchorProvider(connection, wallet as any, {
  //     preflightCommitment: "processed",
  //   });
  //   return new Program(idl as any, PROGRAM_ID, provider);
  // }

  const program = useProgram()
  console.log('program from hook is ', program);
  







  const createTodo = async () => {

    // const program = getProgram()
    console.log(program)
    if (wallet) {
      const [todoPda, bump] = await PublicKey.findProgramAddressSync(
        [Buffer.from("todo"), wallet.publicKey.toBuffer()],
        PROGRAM_ID
      );

      console.log('todoPda is ', todoPda.toBase58())

      const tx = await program.methods
        .createTodo("kshitij bhusla", "bbb ")
        .accounts({
          todoAccount: todoPda,
          signer: wallet.publicKey,
          systemProgram: SystemProgram.programId
        }).rpc()


      console.log(tx)
    }
  }

  const fetchData = async () => {
    // const program = getProgram()
    const PDA = new PublicKey("imgwkmyEg5tpQ2NxwfSpBy587fHjjR1FEDwYLpTv3Mc")
    const accountData = await program.account.todo.fetch(PDA)
    console.log('accountData is', accountData);

  }

  return <div>
    hello world
    <button onClick={createTodo} >Create todo</button>
    <button onClick={fetchData}>Fetch</button>
    <WalletMultiButton />
  </div>;
}
