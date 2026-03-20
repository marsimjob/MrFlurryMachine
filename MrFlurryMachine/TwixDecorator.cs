using System;
using System.Collections.Generic;
using System.Text;

namespace MrFlurryMachine
{
    public class TwixDecorator : MrFlurryDecorator
    {
        public TwixDecorator(IMrFlurry mrFlurry) : base(mrFlurry) { }
        public override string Describe()
        {
            return _mrFlurry.Describe() + " Twix-ed up!";
        }
        public override string Serve()
        {
            return "Twix " + _mrFlurry.Serve();
        }
    }
    }
