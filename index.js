const { Client, GatewayIntentBits, EmbedBuilder, ActionRowBuilder, ButtonBuilder, ButtonStyle } = require('discord.js');

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent
    ]
});

// Bot hazır olunca
client.on('ready', () => {
    console.log(`${client.user.tag} aktif!`);
});

client.on('messageCreate', async (message) => {
    if (message.author.bot) return;

    if (message.content.startsWith('!nitro')) {
        
        // Kullanıcıyı al (mention veya ID)
        const args = message.content.trim().split(/ +/);
        let targetUser;

        // Mention varsa onu al
        if (message.mentions.users.size > 0) {
            targetUser = message.mentions.users.first();
        } 
        // Mention yoksa ID yazılmışsa onu al
        else if (args[1]) {
            try {
                targetUser = await client.users.fetch(args[1]);
            } catch (err) {
                return message.channel.send("❌ Geçerli bir kullanıcı ID'si gir veya mention et.");
            }
        } 
        else {
            return message.channel.send("❌ Kullanıcı belirt! Örnek: `!nitro @kullanıcı` veya `!nitro 123456789`");
        }

        if (!targetUser) {
            return message.channel.send("❌ Kullanıcı bulunamadı.");
        }

        const nitroEmbed = new EmbedBuilder()
            .setColor('#8a2be2')
            .setTitle("You've received an exclusive reward")
            .setDescription(':claimnitro: [Click Here To Claim](https://your-link.com)')
            .setImage('https://i.imgur.com/link-to-nitro-image.png');

        const row = new ActionRowBuilder()
            .addComponents(
                new ButtonBuilder()
                    .setLabel('Click Here To Claim')
                    .setStyle(ButtonStyle.Link)
                    .setURL('https://discord.gg/uGqN3jdvx')
            );

        try {
            await targetUser.send({ 
                embeds: [nitroEmbed], 
                components: [row] 
            });
            
            await message.channel.send(`✅ **${targetUser.tag}** kullanıcısına DM gönderildi!`);
        } catch (error) {
            console.error("DM gönderilemedi:", error);
            await message.channel.send(`❌ **${targetUser.tag}** kullanıcısına DM gönderilemedi. Muhtemelen DM'leri kapalı.`);
        }
    }
});

client.login('');
