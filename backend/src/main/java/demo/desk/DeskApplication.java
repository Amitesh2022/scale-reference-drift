package demo.desk;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import java.time.LocalDate;
@SpringBootApplication
public class DeskApplication {
 public static void main(String[] args) { SpringApplication.run(DeskApplication.class,args); }
 @Bean CommandLineRunner seed(DeskRepository repo) {
  return args -> { if (repo.all().isEmpty()) {
  repo.insert("1",new DeskRecord.Input("North counter scale check","East equipment reviewer","Retail counter","Logged","SCALE-17",LocalDate.now().plusDays(2),"Review the first observation against the approved plan.",7,3));
  repo.insert("2",new DeskRecord.Input("Inbound desk reference","Operations desk","Receiving bay","Rechecking","SCALE-18",LocalDate.now().plusDays(6),"The assigned reviewer has a follow-up check scheduled.",5,4));
  repo.insert("3",new DeskRecord.Input("Packing table comparison","West review team","Packing desk","Within limit","SCALE-19",LocalDate.now().plusDays(10),"The team confirmed the result and kept a note of the evidence.",1,3));
  repo.insert("4",new DeskRecord.Input("Market service counter","East equipment reviewer","Retail counter","Logged","SCALE-21",LocalDate.now().plusDays(14),"Ask the coordinator to review before completion.",6,3));
  repo.insert("5",new DeskRecord.Input("West loading bay scale","Operations desk","Receiving bay","Rechecking","SCALE-22",LocalDate.now().plusDays(18),"Compare the remaining work with the agreed reference.",7,4));
  repo.insert("6",new DeskRecord.Input("Annex packing bench","West review team","Packing desk","Within limit","SCALE-23",LocalDate.now().plusDays(22),"The reviewer resolved the gap and recorded the outcome.",2,3));
  }};
 }
}
