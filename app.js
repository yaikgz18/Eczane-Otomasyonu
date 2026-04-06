let isim,recete,kategori,saat,isimUzunluk,receteKontrol,kategoriKontrol,saatKontrol,saatParcalar;
let sayac=1;
const kuyruk=[];
function ekleFonk()
{
    try {
        isim = document.getElementById("isim").value;
        recete = document.getElementById("receteİd").value;
        kategori = document.getElementById("category").value;
        saat = document.getElementById("saat").value;
        isimUzunluk = isim.trim().length;
        receteKontrol = recete.trim().length;
        kategoriKontrol = kategori.trim().length;
        saatKontrol = saat.trim().length;
        if(isimUzunluk === 0 || saatKontrol === 0 || kategoriKontrol === 0 || receteKontrol === 0)
        {
            throw "Boş Kısımları Doldurunuz!";
        }
        saatParcalar = saat.split(":");
        if(saatParcalar.length != 2)
        {
            throw "Saat Formatı SAAT:DAKİKA Şeklinde Olmalı";
        }
        if(isNaN(saatParcalar[0]) || isNaN(saatParcalar[1]))
        {
            throw "Saat Formatını Kontrol Ediniz";
        }   
        if(saatParcalar[0] < 0 || saatParcalar[0] > 23)
        {
            throw "Saat 0-23 Arasında Olmalı";
        }  
        if(saatParcalar[1] < 0 || saatParcalar[1] > 59)
        {
            throw "Dakika 0-59 Arasında Olmalı";
        }
        
        for(let i=0;i<kuyruk.length;i++)
        {
            if(kuyruk[i].kategori===kategori && kuyruk[i].saat===saat)
            {
                throw "Aynı Kayıttan İki Kere Eklenmez";
            }
        }
        let id=1;
        let yKayit = {
            id: sayac,
            isim: isim,
            recete: recete,
            kategori: kategori,
            saat: saat   
        };
        kuyruk.push(yKayit);
        document.getElementById("msg").innerText = "Kayıt Başarılı.";
        document.getElementById("msg").style.color="green";
        sayac++;
        console.log(kuyruk);
        render();    
      } 
    catch(hMesaj) {
        document.getElementById("msg").innerText = hMesaj;
        document.getElementById("msg").style.color="red";
    }
}
function render()
{
    document.getElementById("list").innerText="";
    if(kuyruk.length===0)
        {
            document.getElementById("msg").innerText="Henüz Kayıt Eklenmedi Liste Boş";
        }
    for(let i=0;i<kuyruk.length;i++)
    {
        let li=document.createElement("li");
        let mevcutKayit=kuyruk[i];
        li.innerText=`#${kuyruk[i].id} |  ${kuyruk[i].saat} |  ${kuyruk[i].kategori} | ${kuyruk[i].recete}  |  ${kuyruk[i].isim}`;
        document.getElementById("list").appendChild(li);
        let silmeButon=document .createElement("button");
        silmeButon.innerText="Kayıtı Sil";
        silmeButon.type="button";
        silmeButon.style.marginLeft="10px";
        li.appendChild(silmeButon);
        silmeButon.onclick=function()
        {
            let silinecekEleman=kuyruk.findIndex(item=>item.id===mevcutKayit.id);
            kuyruk.splice(silinecekEleman,1);
            render();
        }
    }

   
}
function temizle()
{
    kuyruk.length=0;
    render();
    document.getElementById("msg").innerText="";
}
render();