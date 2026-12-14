# Astra 6.3 vs qwen4-35b

## Intro
First let me explain that I wasn't truly trying to put this through all it's paces. I was sittign watching TV with the family and the Advent with your xmas photos came to mind. And I thought of having AI build it after I chose 31 of my favorite photos. And so I start and then though... WAIT A MINUTE. I have to try Qwen4-35b for work ....AND also...how's this Astra 6.3 looking these days.

AND it's COMPLETELY fair if you think this isn't a fair comparison because this isn't where each really excels because it's something very basic. 

BUT I can promise you that I made my very long and winded prompts like always in notepad and then copied and pasted it to each. 

## results
The code you see yourself. To see it in eaction add 'photos' folder into the Astra6.3 and make sure all the photos are webp (it's choice) and that there are small.webp for each, and those are the previews.....VERY NICE 
![alt text](image.png)

And for the Qwen4-35b version add a /pics folder and just name files 1.png to 31.png and you can see the workd for yourself.

## the Harness
The Astra model was running on Visual studio Code (the latest) and choosing the model directly from github's list, nothing special. And set to "medium"

The Qwen4 harness was `pi` and pointing to my local LMStudio which had it installed and running on Mac Studio with 64GB of memory. 

## Notes on the speed
Of course Astra too NOTHING to complete it, it made the previews, converted all the files and even tested it after completing it since visual studio code will give the LLM the ability to control the computer (Or at least an internal browser)

The Qwen4 running on `pi` asked more questions, but did complete it all fairly quickly after I answered the questions and complete the tasks with a very good looking summary and it runs at about 76 tokens per second which happens to be VERY close to what most models that I've used through github work, so was it felt just like every other model I've ever chosen or used at work or at home. INCREDIBLY impressive.