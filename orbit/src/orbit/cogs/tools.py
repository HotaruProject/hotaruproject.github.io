from datetime import timedelta

from hotaru_sdk import Cog, Context, command, cooldown, group, subcommand


class Tools(Cog):
    @command(aliases=["dur"])
    @cooldown(3, seconds=10)
    async def duration(self, ctx: Context, value: timedelta):
        await ctx.reply(str(value))

    @group()
    async def tools(self, ctx: Context):
        await ctx.reply(".tools say text")

    @subcommand("tools")
    async def say(self, ctx: Context, *, text: str):
        await ctx.reply(text, parse_mode=None)
