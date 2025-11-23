import { AlertTitle, Alert, Collapse, Box, Typography } from "@mui/material";
import { upperCase } from "lodash";
import { makeAutoObservable } from "mobx";
import { observer } from "mobx-react";
import { Component } from "react";
import Container, { Service } from "typedi";


@Service()
export class AlertService {
    severity:'error'|'success'|'info'|'warning'='success';
    open:boolean=false;
    title:string='Error';
    message:string='Description';
    timer:any=null

    constructor() {
        makeAutoObservable(this);
    }

    log(
        severity:'error'|'success'|'info'|'warning',
        tittle:string,
        message:string,
        duration=5000
    ){
        this.severity=severity;
        this.title=tittle;
        this.message=message;
        this.open=true;
        this.timer=setTimeout(()=>{
            this.open=false;
            clearTimeout(this.timer);
        },duration)
    }
}

@observer
export default class AlertComponent extends Component {
    alertService=Container.get(AlertService);

    render() {
        return (
            <Box
                sx={{
                    position:'fixed',
                    bottom: '50%',
                    left:'50%',
                    transform: "translate(-50%, -50%)",
                    zIndex:1400,
                    minWidth:"400px",
                    minHeight: "240px"
                }}
            >
                <Collapse in={this.alertService.open}>
                    <Alert severity={this.alertService.severity}>
                        <AlertTitle>{upperCase(this.alertService.title)}</AlertTitle>
                        <Typography noWrap>
                            {this.alertService.message}
                        </Typography>
                    </Alert>
                </Collapse>
            </Box>
        )
    }
}