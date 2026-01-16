let marks = 28;
let grade;
       switch(true){
              case(marks>=0 && marks<=10):
              grade = "F";
              break;
              case(marks>=11 && marks<=30):
              grade = "E";
              break;
              case(marks>=31 && marks<=50):
              grade = "D";
              break;
              case(marks>=51&& marks<=70):
              grade = "C";
              break;
              case(marks>=71 && marks<=90):
              grade = "B";
              break;
              case(marks>=91&& marks<=100):
              grade = "A";
       }
       console.log(grade);
                         
       