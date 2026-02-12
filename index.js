const { Command } = require("commander");
const program = new Command();
const fs=require("fs");
program
  .command("start")
  .description("Read a file and perform simple operations")
  .argument("<file>")
  .option("--count", "count characters")
  .option("--print", "print characters")
  .option("--up", "uppercase")
  .option("--low", "lowercase")
  .option("--h", "help")
  .addHelpText(
    "after",
    `
    Examples:
    node index.js start test.txt --count
    node index.js start test.txt --up
    node index.js start test.txt --low
    `
  )
  .action((file,option)=>{
    const data=fs.readFileSync(file,"utf8");
    if(option.count){
      console.log(data.length)
    }else if(option.up){
      console.log(data.toUpperCase());
    }else if(option.low){
      console.log(data.toLowerCase());
    }else if(option.print){
      console.log(data);
      
    }
  });

    




program.parse();