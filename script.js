            var năm=parseInt(prompt("Nhập năm:"));
            if(năm%10==0){
                document.write("Năm "+năm+" là năm Canh<br> ");
            }
            else if(năm%10==1){
                document.write("Năm "+năm+" là năm Tân<br> ");
            }
            else if(năm%10==2){
                document.write("Năm "+năm+" là năm Nhâm<br> ");
            }
            else if(năm%10==3){
                document.write("Năm "+năm+" là năm Quý<br> ");
            }
            else if(năm%10==4){
                document.write("Năm "+năm+" là năm Giáp<br> ");
            }
            else if(năm%10==5){
                document.write("Năm "+năm+" là năm Ất<br> ");
            }
            else if(năm%10==6){
                document.write("Năm "+năm+" là năm Bính<br> ");
            }
            else if(năm%10==7){
                document.write("Năm "+năm+" là năm Đinh<br> ");
            }
            else if(năm%10==8){
                document.write("Năm "+năm+" là năm Mậu<br> ");
            }
            else if(năm%10==9){
                document.write("Năm "+năm+" là năm Kỷ<br> ");
            }
            var can=["Canh","Tân","Nhâm","Quý","Giáp","Ất","Bính","Đinh","Mậu","Kỷ"];
            if(năm%12==0){
                document.write("Năm "+năm+" là năm Thân ");
            }
            else if(năm%12==1){
                document.write("Năm "+năm+" là năm Dậu ");
            }
            else if(năm%12==2){
                document.write("Năm "+năm+" là năm Tuất ");
            }
            else if(năm%12==3){
                document.write("Năm "+năm+" là năm Hợi ");
            }
            else if(năm%12==4){
                document.write("Năm "+năm+" là năm Tý ");
            }
            else if(năm%12==5){
                document.write("Năm "+năm+" là năm Sửu ");
            }
            else if(năm%12==6){
                document.write("Năm "+năm+" là năm Dần ");
            }
            else if(năm%12==7){
                document.write("Năm "+năm+" là năm Mão ");
            }
            else if(năm%12==8){
                document.write("Năm "+năm+" là năm Thìn ");
            }
            else if(năm%12==9){
                document.write("Năm "+năm+" là năm Tỵ ");
            }
            else if(năm%12==10){
                document.write("Năm "+năm+" là năm Ngọ ");
            }
            else if(năm%12==11){
                document.write("Năm "+năm+" là năm Mùi ");
            }
            var chi=["Thân","Dậu","Tuất","Hợi","Tý","Sửu","Dần","Mão","Thìn","Tỵ","Ngọ","Mùi"];
            document.write("<br>Năm "+năm+" là năm "+can[năm%10]+" "+chi[năm%12]);