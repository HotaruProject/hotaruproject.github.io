from hotaru_sdk import Module

from .cogs.amounts import Amounts
from .cogs.echo import Echo
from .cogs.greetings import Greetings
from .cogs.notes import Notes
from .cogs.pages import Pages
from .cogs.tools import Tools


class App(Module):
    async def setup(self):
        await self.add_cog(Greetings())
        await self.add_cog(Tools())
        await self.add_cog(Echo())
        await self.add_cog(Pages())
        await self.add_cog(Notes())
        await self.add_cog(Amounts())
