import { Service } from "typedi";
import { makeObservable, observable } from "mobx";
import DatabaseLocal from "../../utils/DatabaseLocal";
var _ = require('lodash');

/**
 * Digunakan untuk menyimpan pengaturan secara global (cross component),
 * yang akan disave di local database
 */
@Service()
export class GlobalOptionService {

  key="global-option-service";
  appTheme:string='blueLight';

  constructor(){
    makeObservable(this,{
      appTheme: observable,
    })
    this.loadSettingFromDatabaseLocal()
  }

  saveSettingInDatabaseLocal=()=>{
    // yang diomit tidak untuk disave
    const dataSetting=Object.assign({},_.omit(this,['anyPropertyNotToSaveHere']));
    const string=JSON.stringify(dataSetting)
    DatabaseLocal.setItem(this.key,string)
  }

  loadSettingFromDatabaseLocal=()=>{
    const dataSetting=JSON.parse(DatabaseLocal.getItem(this.key)??'{}')
    Object.assign(this,dataSetting);
  }

}