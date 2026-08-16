"use client";

import { FormEvent, useEffect, useState } from "react";
import { branchAddresses } from "./addresses";

type Row = { sl:number; pin:string; name:string; designation:string; contact:string; branch:string; address:string };
const seed: Row[] = branchAddresses.map((x) => ({ sl:x.sl, pin:"", name:"", designation:"", contact:"", branch:x.branch, address:x.address }));

export default function AddressDirectory() {
  const [rows,setRows] = useState<Row[]>(seed);
  const [query,setQuery] = useState("");
  const [editing,setEditing] = useState<Row|null|undefined>(undefined);
  const [ready,setReady] = useState(false);

  useEffect(() => {
    const saved=localStorage.getItem("hr-branch-contacts-v2");
    if(saved) try {
      const parsed=JSON.parse(saved) as Array<Partial<Row>&Pick<Row,"sl">>;
      setRows(parsed.map((row)=>({
        sl:row.sl, pin:row.pin??"", name:row.name??"", designation:row.designation??"",
        contact:row.contact??"", branch:row.branch??branchAddresses.find((x)=>x.sl===row.sl)?.branch??"",
        address:row.address??""
      })));
    } catch {}
    setReady(true);
  },[]);
  useEffect(()=>{ if(ready) localStorage.setItem("hr-branch-contacts-v2",JSON.stringify(rows)); },[rows,ready]);

  const shown=rows.filter((x)=>Object.values(x).join(" ").toLowerCase().includes(query.toLowerCase()));
  function save(e:FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f=new (FormData as unknown as { new(form: HTMLFormElement): { get(name: string): unknown } })(e.currentTarget);
    const item:Row={
      sl:editing?.sl??Math.max(0,...rows.map((x)=>x.sl))+1,
      pin:String(f.get("pin")), name:String(f.get("name")), designation:String(f.get("designation")),
      contact:String(f.get("contact")), branch:String(f.get("branch")), address:String(f.get("address"))
    };
    setRows((current)=>editing?current.map((x)=>x.sl===editing.sl?item:x):[item,...current]);
    setEditing(undefined);
  }

  return <>
    <section className="pageHead"><div><p className="eyebrow">BRANCH DIRECTORY</p><h1>শাখার ঠিকানা সমূহ</h1><p>শাখাভিত্তিক দায়িত্বশীল ব্যক্তির তথ্য ও অফিসিয়াল যোগাযোগ</p></div><div className="actions"><button className="secondary" onClick={()=>(globalThis as unknown as { print: () => void }).print()}>▣ তালিকা প্রিন্ট করুন</button><button className="primary" onClick={()=>setEditing(null)}>＋ নতুন এন্ট্রি</button></div></section>
    <section className="addressStats"><div><span>⌂</span><p>মোট তালিকাভুক্ত এন্ট্রি<strong>{rows.length.toLocaleString("bn-BD")}</strong></p></div><label className="search">⌕ <input value={query} onChange={(e)=>setQuery(e.target.value)} placeholder="PIN, নাম, শাখা বা ঠিকানা দিয়ে খুঁজুন..."/></label></section>
    <section className="simplePanel addressPanel"><div className="addressTableHead"><b>শাখার তালিকা</b><span>{shown.length.toLocaleString("bn-BD")}টি ফলাফল</span></div><div className="tableWrap"><table className="contactTable"><thead><tr><th>SL</th><th>PIN</th><th>Name</th><th>Designation</th><th>Official Contact</th><th>Branch</th><th>Branch Address</th><th>অ্যাকশন</th></tr></thead><tbody>{shown.map((x)=><tr key={x.sl}><td><b className="slBadge">{x.sl}</b></td><td>{x.pin||"—"}</td><td><strong>{x.name||"—"}</strong></td><td>{x.designation||"—"}</td><td>{x.contact||"—"}</td><td>{x.branch||"—"}</td><td>{x.address||<span className="missing">ঠিকানা পাওয়া যায়নি</span>}</td><td><div className="rowActions"><button onClick={()=>setEditing(x)}>✎</button><button className="deleteBtn" onClick={()=>setRows((a)=>a.filter((b)=>b.sl!==x.sl))}>⌫</button></div></td></tr>)}</tbody></table></div></section>
    {editing!==undefined&&<div className="overlay" onMouseDown={()=>setEditing(undefined)}><section className="modal wideModal" onMouseDown={(e)=>e.stopPropagation()}><button className="close" onClick={()=>setEditing(undefined)}>×</button><h2>{editing?"এন্ট্রি Edit করুন":"নতুন এন্ট্রি যোগ করুন"}</h2><form className="taskForm" onSubmit={save}><label>PIN<input name="pin" required defaultValue={editing?.pin}/></label><label>Name<input name="name" required defaultValue={editing?.name}/></label><label>Designation<input name="designation" required defaultValue={editing?.designation}/></label><label>Official Contact<input name="contact" required defaultValue={editing?.contact}/></label><label>Branch<input name="branch" required defaultValue={editing?.branch}/></label><label className="full">Branch Address<textarea name="address" required defaultValue={editing?.address}/></label><button className="primary full">সংরক্ষণ করুন</button></form></section></div>}
  </>;
}
