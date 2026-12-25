from hotaru_sdk import Cog, Context, command

from ..services.greeting import display_name


class Greetings(Cog):
    @command(aliases=["hi"])
    async def hello(self, ctx: Context, *, name: str = "Hotaru"):
        await ctx.reply(ctx.t("greeting", name=display_name(name)), parse_mode=None)
