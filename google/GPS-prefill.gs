// 貼到原本 Apps Script 專案的新 .gs 檔，執行 getObservationPrefillConfig。
// 只讀取既有表單並產生設定，不會新增或送出回覆。
function getObservationPrefillConfig(){
 const f=FormApp.openById('1Ojj5oIZjOV3FEyMi6FPgIV-SG6dHChWwVXpkeGjm7PA');
 const markers={code:'GPSCODE123',station:'草地',type:'植物',temp:'23.456',note:'GPSNOTE123',photo:'https://example.com/gpsphoto123'};
 const titles={'匿名參與代碼':'code','觀察站':'station','觀察類型':'type','溫度（°C）':'temp','觀察內容':'note','照片連結（選填，避免個資）':'photo'};
 let response=f.createResponse();
 f.getItems().forEach(i=>{const k=titles[i.getTitle()];if(!k)return;let item;switch(i.getType()){case FormApp.ItemType.TEXT:item=i.asTextItem();break;case FormApp.ItemType.PARAGRAPH_TEXT:item=i.asParagraphTextItem();break;case FormApp.ItemType.MULTIPLE_CHOICE:item=i.asMultipleChoiceItem();break;default:throw Error('不支援欄位：'+i.getTitle());}response.withItemResponse(item.createResponse(markers[k]));});
 const query=response.toPrefilledUrl().split('?')[1]||'';const fields={};query.split('&').forEach(pair=>{const idx=pair.indexOf('=');if(idx<0)return;const name=decodeURIComponent(pair.slice(0,idx)),val=decodeURIComponent(pair.slice(idx+1).replace(/\+/g,' '));Object.keys(markers).forEach(k=>{if(val===markers[k]&&/^entry\.\d+$/.test(name))fields[k]=name;});});
 if(Object.keys(fields).length!==6)throw Error('欄位未完整找到，請確認原始表單題目名稱。');
 Logger.log('window.ECO_CONFIG.observeFields = '+JSON.stringify(fields,null,2)+';');
}
