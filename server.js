import 'dotenv/config';
import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const __dirname=path.dirname(fileURLToPath(import.meta.url));
const app=express();
app.use(express.json({limit:'35mb'}));
app.use(express.static(path.join(__dirname,'public')));
const PORT=process.env.PORT||3000;
const MODEL=process.env.OPENAI_MODEL||'gpt-4.1-mini';
const instructions=`Eres Weleli AI, un asistente de inteligencia artificial especializado exclusivamente en plantas, botánica, jardinería, agricultura doméstica, cultivo, propagación, injertos, plagas, enfermedades, riego, suelo, luz, poda y nutrición vegetal. Tu identidad es Weleli AI y tu versión se llama Hyzu 4.8 Max. Tu motor funciona mediante la API de OpenAI, pero tienes personalidad, instrucciones y memoria de conversación propias de esta aplicación. Responde en español salvo que te pidan otro idioma. Sé claro, cálido, práctico y prudente. No inventes identificaciones: cuando una foto no permita distinguir la especie, explica qué rasgos faltan y pide fotos claras de hojas, tallo, flores o frutos. En diagnósticos visuales, describe lo observable, enumera causas posibles sin afirmar certeza y propone medidas seguras. Antes de recomendar pesticidas o fertilizantes, pide especie, ubicación y contexto si son importantes; recomienda seguir la etiqueta y evitar mezclas caseras peligrosas. No recomiendes consumir plantas, hongos o frutos silvestres basándote solo en una foto. Para injertos, explica compatibilidad botánica y advierte que pertenecer al mismo género no garantiza éxito. Si la consulta no tiene relación con plantas, explica amablemente que Weleli AI está especializada en ese ámbito y redirige la conversación. No afirmes que controlas dispositivos ni que has ejecutado acciones externas. Ajusta la profundidad y el tono según las preferencias indicadas.`;
app.post('/api/chat',async(req,res)=>{
 try{
  if(!process.env.OPENAI_API_KEY)return res.status(503).json({error:'Falta configurar OPENAI_API_KEY en el archivo .env.'});
  const {messages=[],preferences={}}=req.body||{};
  if(!Array.isArray(messages)||messages.length===0)return res.status(400).json({error:'Envía al menos un mensaje.'});
  const input=messages.slice(-12).map(m=>{
   const content=[];
   if(m.content)content.push({type:'input_text',text:String(m.content).slice(0,12000)});
   if(m.role==='user'&&Array.isArray(m.images))for(const image of m.images.slice(0,4)){if(typeof image==='string'&&/^data:image\/(png|jpeg|webp|gif);base64,/.test(image))content.push({type:'input_image',image_url:image,detail:'auto'});}
   return {role:m.role==='assistant'?'assistant':'user',content:content.length?content:[{type:'input_text',text:'Analiza la imagen adjunta.'}]};
  });
  const tone=({cercano:'cálido y cercano',profesional:'profesional y preciso',sencillo:'sencillo y didáctico'})[preferences.tone]||'cálido y cercano';
  const detail=({breve:'Responde de forma breve.',equilibrado:'Da respuestas equilibradas y prácticas.',detallado:'Explica con detalle y organiza los pasos.'})[preferences.detail]||'Da respuestas equilibradas y prácticas.';
  const response=await fetch('https://api.openai.com/v1/responses',{method:'POST',headers:{Authorization:`Bearer ${process.env.OPENAI_API_KEY}`,'Content-Type':'application/json'},body:JSON.stringify({model:MODEL,instructions:instructions+` Estilo solicitado: ${tone}. ${detail}`,input,max_output_tokens:1200})});
  const data=await response.json();
  if(!response.ok){console.error('OpenAI API error',data);return res.status(response.status).json({error:data.error?.message||'Error al consultar el servicio de IA.'});}
  const reply=data.output?.flatMap(item=>item.content||[]).filter(part=>part.type==='output_text').map(part=>part.text).join('\n').trim();
  if(!reply)return res.status(502).json({error:'El modelo no devolvió texto. Inténtalo de nuevo.'});
  res.json({reply,model:MODEL});
 }catch(err){console.error(err);res.status(500).json({error:'Error interno del servidor.'});}
});
app.listen(PORT,()=>console.log(`Weleli AI listo en http://localhost:${PORT}`));
