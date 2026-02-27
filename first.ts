import { Command } from 'commander';
import { OpenRouter } from '@openrouter/sdk';

const program = new Command();
  
const client = new OpenRouter({
  apiKey: process.env.OPENROUTER_API_KEY
});

program
    .name("ai")
    .description("using openrouter api for the first time");

program.command('ask')
    .argument('<question>')
    .action(async (question: string) => {
        const response = await client.chat.send({
            chatGenerationParams: {
                model: "openai/gpt-oss-20b:free",
                messages: [
                    { role: "user", content: question }
                ],
                stream: false
            }
        })
        console.log(response.choices[0]?.message.content)
    });

program.parse(process.argv);