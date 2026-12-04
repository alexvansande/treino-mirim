// Recorder Hero: All on-screen words, in Portuguese and English.
'use strict';
/* ---------- words ---------- */
const TX={pt:{
 ofIngrid:'da Ingrid',free:'Tocar livre',freeSub:'Toque qualquer nota, veja a dedilhação e se está afinada', easy:'Fácil',easySub:'Escalas: suba, desça e pule de nota em nota',
 medium:'Médio',mediumSub:'As primeiras músicas',hard:'Difícil',hardSub:'Músicas mais complicadas',
 lockMed:n=>`Termine mais ${n} ${n>1?'fáceis':'fácil'} para abrir`,lockHard:n=>`Termine mais ${n} ${n>1?'médios':'médio'} para abrir`,
 lockCard:'Termine duas do nível anterior',lockPrev:'Termine a anterior para abrir',listen2:'Ouvir a música',stopListen:'Parar',
 myPrizes:'Meus prêmios',rhythm:'Tocar no ritmo',rhythmOn:'Tocar esta no ritmo',rhythmOff:'Parar o ritmo',withBand:'(com a banda!)',slow:'Devagar',fast:'Rápido',
 hintOrder:'Espante os passarinhos na ordem, sem pressa. Dormindo agarrado no fio = nota na linha. Acordado, em pé no fio = nota no espaço.',hintRhythm:'Espante cada passarinho quando ele chegar no círculo. Dormindo agarrado no fio = nota na linha. Acordado, em pé no fio = nota no espaço.',
 play:'Tocar!',listen:'Ouvir primeiro',again:'De novo',nextLv:'Próxima',menu:'Início',settings:'Ajustes',language:'Idioma',recType:'Tipo de flauta',
 baroque:'Barroca',german:'Germânica',recHelp:'Só muda o Fá. Olhe atrás da flauta: B = barroca, G = germânica.',tapKeys:'Mostrar botões de notas na tela',showNames:'Escrever o nome da nota nos passarinhos',tapWake:'Toque na tela para ligar o microfone',micTest:'Testar microfone',
 reset:'Apagar progresso',reset2:'Toque de novo para apagar',done:'Pronto',prizeHint:'Ganhe estrelas tocando. Toque em um prêmio para o Piu usar!',
 hello:['Oi, Ingrid! Vamos tocar flauta?','Que bom te ver! Qual vai ser hoje?','Estou pronto para cantar com você!'],
 nextPrize:(n,k)=>`Próximo prêmio: ${n} (faltam ${k})`,allPrizes:'Você ganhou todos os prêmios!',days:n=>`${n} dias seguidos`,
 thumb:'polegar',left:'mão esquerda',right:'mão direita',high:'agudo',low:'baixo',hi:'alto',
 start:'Toque a nota certa para o passarinho voar!',wrong:(a,b)=>`Quase! Isso foi ${a}. Procure o ${b}.`,soft:'Sopre mais suave!',
 praise:['Isso!','Uau!','Lindo!','Arrasou!','Incrível!','Que som bonito!'],combo:n=>`${n} seguidas`,
 res:['Vamos tentar de novo?','Boa! Você chegou até o fim!','Muito bem, Ingrid!','Perfeito! Você é uma Recorder Hero!'],
 resOrder:w=>w?`Notas trocadas: ${w}`:'Nenhuma nota trocada!',resRhythm:(h,n)=>`Você acertou ${h} de ${n} notas no ritmo.`,
 newPrize:n=>`Prêmio novo: ${n}!`,freeIdle:'Toque qualquer nota!',inTune:'Afinado!',flat:'Um pouco baixo. Sopre um pouquinho mais forte.',sharp:'Um pouco alto. Sopre mais suave.',
 freeSay:'Eu canto junto! Tente encontrar todas as notas.',foundAll:'Você encontrou todas as notas! +3 estrelas',
 noMic:'Não consegui ligar o microfone. Use os botões de notas.',soon:'Mais músicas em breve!',lvl:['fácil','médio','difícil'],
 pz:{bow:'Laço',flower:'Flor',hat:'Chapéu de festa',shades:'Óculos escuros',phones:'Fones',crown:'Coroa',egg1:'O ovo racha',egg2:'O ovo abre!',pet3:'Bichinho com asas'},
 surprise:'Surpresa'
},en:{
 ofIngrid:"Ingrid's",free:'Free play',freeSub:'Play any note, see the fingering and if it is in tune', easy:'Easy',easySub:'Scales: go up, down and jump between notes',
 medium:'Medium',mediumSub:'The first songs',hard:'Hard',hardSub:'Trickier songs',
 lockMed:n=>`Finish ${n} more easy ${n>1?'ones':'one'} to open`,lockHard:n=>`Finish ${n} more medium ${n>1?'ones':'one'} to open`,
 lockCard:'Finish two from the tier below',lockPrev:'Finish the one before to open',listen2:'Listen to the song',stopListen:'Stop',
 myPrizes:'My prizes',rhythm:'Play in rhythm',rhythmOn:'Play this one in rhythm',rhythmOff:'Stop the rhythm',withBand:'(with the band!)',slow:'Slow',fast:'Fast',
 hintOrder:'Shoo the birds in order, no rush. Asleep hugging the wire = note on a line. Awake, standing on the wire = note in a space.',hintRhythm:'Shoo each bird when it reaches the circle. Asleep hugging the wire = note on a line. Awake, standing on the wire = note in a space.',
 play:'Play!',listen:'Listen first',again:'Again',nextLv:'Next',menu:'Home',settings:'Settings',language:'Language',recType:'Recorder type',
 baroque:'Baroque',german:'German',recHelp:'Only changes F. Look at the back of the recorder: B = baroque, G = German.',tapKeys:'Show note buttons on screen',showNames:'Write the note name on the birds',tapWake:'Tap the screen to turn on the microphone',micTest:'Test microphone',
 reset:'Erase progress',reset2:'Tap again to erase',done:'Done',prizeHint:'Earn stars by playing. Tap a prize for Piu to wear it!',
 hello:['Hi Ingrid! Ready to play?','Good to see you! What shall we play?','I am ready to sing with you!'],
 nextPrize:(n,k)=>`Next prize: ${n} (${k} to go)`,allPrizes:'You won every prize!',days:n=>`${n} days in a row`,
 thumb:'thumb',left:'left hand',right:'right hand',high:'high',low:'flat',hi:'sharp',
 start:'Play the right note to make the bird fly away!',wrong:(a,b)=>`Almost! That was ${a}. Look for ${b}.`,soft:'Blow more gently!',
 praise:['Yes!','Wow!','Lovely!','Nailed it!','Amazing!','Beautiful sound!'],combo:n=>`${n} in a row`,
 res:['Shall we try again?','Nice! You made it to the end!','Well done, Ingrid!','Perfect! You are a Recorder Hero!'],
 resOrder:w=>w?`Mixed-up notes: ${w}`:'No mixed-up notes!',resRhythm:(h,n)=>`You hit ${h} of ${n} notes in rhythm.`,
 newPrize:n=>`New prize: ${n}!`,freeIdle:'Play any note!',inTune:'In tune!',flat:'A little flat. Blow a tiny bit harder.',sharp:'A little sharp. Blow more gently.',
 freeSay:'I sing along! Try to find every note.',foundAll:'You found every note! +3 stars',
 noMic:"I couldn't turn on the microphone. Use the note buttons.",soon:'More songs coming soon!',lvl:['easy','medium','hard'],
 pz:{bow:'Bow',flower:'Flower',hat:'Party hat',shades:'Sunglasses',phones:'Headphones',crown:'Crown',egg1:'The egg cracks',egg2:'The egg hatches!',pet3:'Pet with wings'},
 surprise:'Surprise'
}};
const t=k=>TX[S.lang][k];
