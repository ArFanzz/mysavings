export type TxType = "income" | "expense" | "allocation" | "withdrawal";
export type Transaction = { id:string; title:string; category:string; type:TxType; amount:number; date:string; note?:string; goalId?:string };
export type Goal = { id:string; name:string; icon:string; target:number; saved:number; color:string; deadline:string };
export type SavingsData = { transactions:Transaction[]; goals:Goal[] };
