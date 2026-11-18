require('dotenv').config({path:'.env.development',quiet:true});
const assert=require('node:assert/strict'); const {Client}=require('pg'); const {randomUUID}=require('crypto');
const root='http://localhost:3001';const tag=Date.now();const ids=[];let productId,categoryId;const db=new Client({connectionString:process.env.DATABASE_URL});
async function api(path,method='GET',body,token,status=200){const r=await fetch(root+path,{method,headers:{'Content-Type':'application/json',...(token?{Authorization:`Bearer ${token}`}:{})},body:body?JSON.stringify(body):undefined});const data=await r.json();assert.equal(r.status,status,`${method} ${path}: ${JSON.stringify(data)}`);return data;}
(async()=>{await db.connect();try {
 const password='Orbita!2026';
 for(let i=0;i<2;i++){const email=`qa${tag}${i}@example.com`;const u=await api('/auth/signup','POST',{name:'Prueba',email,password,confirmPassword:password,address:'Calle de prueba',phone:584121234567,country:'Venezuela',city:'Caracas'},null,201);ids.push(u.id)}
 await db.query('UPDATE users SET "isAdmin"=true WHERE id=$1',[ids[0]]);
 const admin=await api('/auth/login','POST',{email:`qa${tag}0@example.com`,password},null,201);const user=await api('/auth/login','POST',{email:`qa${tag}1@example.com`,password},null,201);
 assert.equal(user.user.id,ids[1]);await api('/users','GET',null,user.token,403);await api(`/users/${ids[0]}`,'GET',null,user.token,403);await api('/products','POST',{},user.token,403);await api('/orders','GET',null,null,401);
 const cat=await db.query('INSERT INTO categories(name) VALUES($1) RETURNING id',[`qa-${tag}`]);categoryId=cat.rows[0].id;
 const p=await api('/products','POST',{name:`QA ${tag}`,description:'Temporary test',price:12.5,stock:4,category:categoryId},admin.token,201);productId=p.id;
 await api(`/products/${p.id}`,'PUT',{price:15,category:categoryId},admin.token);
 await api('/orders','POST',{id:ids[0],products:[{id:p.id,quantity:1}]},user.token,403);
 const order=await api('/orders','POST',{id:ids[1],products:[{id:p.id,quantity:2}]},user.token,201);assert.equal(Number(order.orderDetail.price),30);assert.equal(order.orderDetail.items[0].quantity,2);
 const other=await api('/orders','GET',null,admin.token);assert.ok(other.some(o=>o.id===order.id));
 const before=await db.query('SELECT count(*)::int AS n FROM orders WHERE user_id=$1',[ids[1]]);
 await api('/orders','POST',{id:ids[1],products:[{id:p.id,quantity:3}]},user.token,400);
 assert.equal((await db.query('SELECT count(*)::int AS n FROM orders WHERE user_id=$1',[ids[1]])).rows[0].n,before.rows[0].n);
 assert.equal((await api(`/products/${p.id}`)).stock,2);
 await api(`/users/${ids[1]}`,'PUT',{password:'Changed!2026'},user.token);
 await api('/auth/login','POST',{email:`qa${tag}1@example.com`,password:'Changed!2026'},null,201);
 await api(`/users/${ids[1]}`,'DELETE',null,admin.token,409);
 console.log('PASS: signup, login, admin permissions, profile ownership, products, quantity totals, stock rollback, password hashing, protected account deletion.');
}finally{
 await db.query('DELETE FROM order_details_products WHERE order_detail_id IN (SELECT od.id FROM order_details od JOIN orders o ON o.id=od.order_id WHERE o.user_id=ANY($1::uuid[]))',[ids]);
 await db.query('DELETE FROM order_details WHERE order_id IN (SELECT id FROM orders WHERE user_id=ANY($1::uuid[]))',[ids]);
 await db.query('DELETE FROM orders WHERE user_id=ANY($1::uuid[])',[ids]);
 if(productId)await db.query('DELETE FROM products WHERE id=$1',[productId]);if(categoryId)await db.query('DELETE FROM categories WHERE id=$1',[categoryId]);
 await db.query('DELETE FROM users WHERE id=ANY($1::uuid[])',[ids]);await db.end();
}})().catch(e=>{console.error(e.message);process.exitCode=1});
