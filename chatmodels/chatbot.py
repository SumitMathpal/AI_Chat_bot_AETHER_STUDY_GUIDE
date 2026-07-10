# import os 
from dotenv import load_dotenv
# from mistralai.client import Mistral
from langchain_mistralai import ChatMistralAI
from langchain_core.messages import AIMessage,SystemMessage,HumanMessage

#load enviromemtal Variables
load_dotenv()



model = ChatMistralAI(model="mistral-small-2506",temperature=0.9)

messages= [
  SystemMessage(content="You are Funny")
]
print("___hello i am chatbot may i can help you ? exit type 'quit_____'")
while True:

  prompt = input("you : ")
  messages.append(HumanMessage(content=prompt))
  if prompt=="quit":
   
    break
  
  response = model.invoke(messages)
  messages.append(AIMessage(content=response.content))
  print("Bot:",response.content) 
print(messages)